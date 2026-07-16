import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx'])
const ALIASES = new Map([
  ['@app', 'app'],
  ['@layouts', 'layouts'],
  ['@modules', 'modules'],
  ['@pages', 'pages'],
  ['@shared', 'shared'],
])

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name)
    if (entry.isDirectory()) return collectSourceFiles(target)
    return SOURCE_EXTENSIONS.has(path.extname(entry.name)) ? [target] : []
  }))
  return files.flat()
}

function getLayer(relativePath) {
  return relativePath.split(path.sep)[0]
}

function getModuleName(relativePath) {
  const parts = relativePath.split(path.sep)
  return parts[0] === 'modules' ? parts[1] : undefined
}

function resolveImport(sourceFile, specifier, sourceRoot) {
  if (specifier.startsWith('.')) {
    return path.resolve(path.dirname(sourceFile), specifier)
  }

  for (const [alias, directory] of ALIASES) {
    if (specifier === alias || specifier.startsWith(`${alias}/`)) {
      const suffix = specifier.slice(alias.length).replace(/^\//, '')
      return path.join(sourceRoot, directory, suffix)
    }
  }

  return undefined
}

function collectSpecifiers(sourceFile) {
  const specifiers = []

  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node))
      && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      specifiers.push({ node: node.moduleSpecifier, value: node.moduleSpecifier.text })
    }

    if (ts.isCallExpression(node)
      && node.expression.kind === ts.SyntaxKind.ImportKeyword
      && node.arguments.length === 1
      && ts.isStringLiteral(node.arguments[0])) {
      specifiers.push({ node: node.arguments[0], value: node.arguments[0].text })
    }

    ts.forEachChild(node, visit)
  }

  visit(sourceFile)
  return specifiers
}

function validateImport({ sourceRelative, targetRelative, specifier }) {
  const sourceLayer = getLayer(sourceRelative)
  const targetLayer = getLayer(targetRelative)
  const sourceModule = getModuleName(sourceRelative)
  const targetModule = getModuleName(targetRelative)

  if (sourceLayer === 'shared' && ['app', 'layouts', 'modules', 'pages'].includes(targetLayer)) {
    return 'shared layer cannot depend on higher-level application code'
  }

  if (sourceLayer === 'layouts' && targetLayer === 'modules') {
    return 'layouts cannot depend on business modules'
  }

  if (sourceModule && targetModule && sourceModule !== targetModule) {
    return `module ${sourceModule} cannot depend on module ${targetModule}`
  }

  const publicModuleImport = specifier === `@modules/${targetModule}`
  const publicMockImport = sourceLayer === 'mocks' && specifier === `@modules/${targetModule}/mocks`
  if (targetModule && sourceModule !== targetModule && !publicModuleImport && !publicMockImport) {
    return `module ${targetModule} must be imported through @modules/${targetModule}`
  }

  return undefined
}

export async function analyzeProject(projectRoot) {
  const sourceRoot = path.resolve(projectRoot, 'src')
  const files = await collectSourceFiles(sourceRoot)
  const violations = []

  for (const file of files) {
    const content = await readFile(file, 'utf8')
    const sourceFile = ts.createSourceFile(
      file,
      content,
      ts.ScriptTarget.Latest,
      true,
      file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    )
    const sourceRelative = path.relative(sourceRoot, file)

    for (const { node, value: specifier } of collectSpecifiers(sourceFile)) {
      const target = resolveImport(file, specifier, sourceRoot)
      if (!target) continue

      const targetRelative = path.relative(sourceRoot, target)
      if (targetRelative.startsWith('..')) continue

      const reason = validateImport({ sourceRelative, targetRelative, specifier })
      if (!reason) continue

      const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile))
      violations.push({
        file: sourceRelative.split(path.sep).join('/'),
        line: line + 1,
        reason,
        specifier,
      })
    }
  }

  return violations
}

async function main() {
  const projectRoot = path.resolve(process.argv[2] ?? process.cwd())
  const violations = await analyzeProject(projectRoot)

  if (violations.length === 0) {
    console.log('Import boundaries passed')
    return
  }

  console.error('Import boundary violations:')
  for (const violation of violations) {
    console.error(`- ${violation.file}:${violation.line} ${violation.specifier} - ${violation.reason}`)
  }
  process.exitCode = 1
}

const entryUrl = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : undefined
if (entryUrl === import.meta.url) await main()
