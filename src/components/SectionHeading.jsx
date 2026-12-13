export default function SectionHeading({ index, kicker, title, description }) {
  return <div className="section-heading"><div className="section-kicker"><span>{index}</span><i />{kicker}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>
}
