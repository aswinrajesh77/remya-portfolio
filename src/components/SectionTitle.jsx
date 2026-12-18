export default function SectionTitle({ children, id }) {
  return <div className="stitle reveal"><h2 id={id}>{children}</h2><span className="rule" aria-hidden="true" /></div>
}
