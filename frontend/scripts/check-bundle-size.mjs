import { gzipSync } from 'node:zlib'
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const distDir = new URL('../dist/', import.meta.url)
const assetsDir = new URL('./assets/', distDir)
const assetsPath = fileURLToPath(assetsDir)
const manifestPath = new URL('./.vite/manifest.json', distDir)
const targetInitialGzip = 350 * 1024
const hardChunkGzip = 400 * 1024

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
const entryRecord = Object.entries(manifest).find(([, item]) => item.isEntry)
const entryKey = entryRecord?.[0]
const entry = entryRecord?.[1]

if (!entry?.file) {
  throw new Error('未在 Vite manifest 中找到应用入口')
}

const files = (await readdir(assetsDir)).filter((file) => file.endsWith('.js'))
const rows = []

for (const file of files) {
  const source = await readFile(join(assetsPath, file))
  rows.push({
    file,
    raw: source.byteLength,
    gzip: gzipSync(source).byteLength,
  })
}

rows.sort((left, right) => right.gzip - left.gzip)

const formatKb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`
const entryRow = rows.find((row) => entry.file.endsWith(row.file))
const echartsRows = rows.filter((row) => row.file.startsWith('echarts-vendor-'))
const hardFailures = rows.filter((row) => row.gzip > hardChunkGzip)
const initialManifestKeys = new Set()

function collectInitialImports(key) {
  if (initialManifestKeys.has(key)) return
  initialManifestKeys.add(key)
  for (const importedKey of manifest[key]?.imports ?? []) {
    collectInitialImports(importedKey)
  }
}

collectInitialImports(entryKey)

const initialFiles = new Set(
  [...initialManifestKeys]
    .map((key) => manifest[key]?.file)
    .filter((file) => file?.endsWith('.js'))
    .map((file) => file.split('/').at(-1)),
)
const initialGzip = rows
  .filter((row) => initialFiles.has(row.file))
  .reduce((total, row) => total + row.gzip, 0)

console.table(rows.map((row) => ({
  chunk: row.file,
  raw: formatKb(row.raw),
  gzip: formatKb(row.gzip),
})))

if (!entryRow) {
  throw new Error(`未找到入口产物：${entry.file}`)
}

if (echartsRows.length === 0) {
  throw new Error('ECharts 未形成独立 echarts-vendor chunk')
}

if (echartsRows.some((row) => initialFiles.has(row.file))) {
  throw new Error('ECharts chunk 仍位于首屏同步依赖链')
}

if (hardFailures.length > 0) {
  throw new Error(`以下 chunk 超过 ${formatKb(hardChunkGzip)} 硬预算：${hardFailures.map((row) => row.file).join(', ')}`)
}

if (initialGzip > targetInitialGzip) {
  console.warn(`首屏同步 JS gzip ${formatKb(initialGzip)}，尚未达到 ${formatKb(targetInitialGzip)} 目标预算`)
} else {
  console.log(`业务入口 gzip ${formatKb(entryRow.gzip)}；首屏同步 JS gzip ${formatKb(initialGzip)}，达到 ${formatKb(targetInitialGzip)} 目标预算`)
}
