import { skillCategories } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import CodeBlock from "./CodeBlock";


function JsonLine({ indent, content, comma }) {
  return (
    <div className="text-sm" style={{ paddingLeft: `${indent * 1.25}rem` }}>
      {content}
      {comma && <span className="text-text-comment">,</span>}
    </div>
  );
}


export default function Skills() {
  return (
    <section>
      <SectionHeading id="skills" title="Skills" />
      <CodeBlock filename="package.json">
        <JsonLine indent={0} content={<span className="text-text-comment">{"{"}</span>} />
        <JsonLine
          indent={1}
          content={
            <>
              <span className="text-blue">&quot;name&quot;</span>
              <span className="text-text-comment">: </span>
              <span className="text-accent">&quot;@kalyan/capabilities&quot;</span>
            </>
          }
          comma
        />
        <JsonLine
          indent={1}
          content={
            <>
              <span className="text-blue">&quot;version&quot;</span>
              <span className="text-text-comment">: </span>
              <span className="text-accent">&quot;2026.03&quot;</span>
            </>
          }
          comma
        />
        <JsonLine
          indent={1}
          content={
            <>
              <span className="text-blue">&quot;main&quot;</span>
              <span className="text-text-comment">: </span>
              <span className="text-accent">&quot;agentic-systems&quot;</span>
            </>
          }
          comma
        />
        <JsonLine
          indent={1}
          content={
            <>
              <span className="text-blue">&quot;dependencies&quot;</span>
              <span className="text-text-comment">: {"{"}</span>
            </>
          }
        />
        {skillCategories.map((skill, i) => (
          <JsonLine
            key={skill.key}
            indent={2}
            content={
              <>
                <span className="text-blue">&quot;{skill.key}&quot;</span>
                <span className="text-text-comment">: </span>
                <span className="text-accent">&quot;{skill.desc}&quot;</span>
              </>
            }
            comma={i < skillCategories.length - 1}
          />
        ))}
        <JsonLine indent={1} content={<span className="text-text-comment">{"}"}</span>} />
        <JsonLine indent={0} content={<span className="text-text-comment">{"}"}</span>} />
      </CodeBlock>
    </section>
  );
}
