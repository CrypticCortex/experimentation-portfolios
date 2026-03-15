export default function SectionHeading({ id, title }) {
  return (
    <h2 id={id} className="text-xl font-bold mb-8 scroll-mt-20">
      <span className="text-text-comment">\section{"{"}</span>
      <span className="text-text-primary">{title}</span>
      <span className="text-text-comment">{"}"}</span>
    </h2>
  );
}
