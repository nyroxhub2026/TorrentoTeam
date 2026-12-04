type Props = { eyebrow?: string; title: string; subtitle?: string }
export default function SectionTitle({ eyebrow, title, subtitle }: Props) {
  return <div className="section-heading">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>
}