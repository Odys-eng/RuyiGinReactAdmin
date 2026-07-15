import type { PropsWithChildren, ReactNode } from 'react'

interface SectionPanelProps extends PropsWithChildren {
  title: string
  subtitle?: string
  extra?: ReactNode
  className?: string
}

function SectionPanel({ title, subtitle, extra, className = '', children }: SectionPanelProps) {
  return (
    <section className={`section-panel ${className}`.trim()}>
      <div className="section-panel-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {extra}
      </div>
      <div className="section-panel-body">{children}</div>
    </section>
  )
}

export default SectionPanel
