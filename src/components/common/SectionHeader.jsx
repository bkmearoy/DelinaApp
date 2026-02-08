export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-5">
      <h2 className="fw-bold">{title}</h2>
      {subtitle && <p className="text-muted">{subtitle}</p>}
      <div className="section-divider mx-auto mt-3" />
    </div>
  );
}
