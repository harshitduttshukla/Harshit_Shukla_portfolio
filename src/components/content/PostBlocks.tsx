import { ArticleChart } from "@/components/content/ArticleCharts";
import { RichText } from "@/components/content/RichText";
import type { PostBlock } from "@/content/posts";

/** Renders a section's ordered content blocks (see PostBlock in content/posts). */
export function PostBlocks({ blocks }: { blocks: PostBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case "p":
            return <p key={key}><RichText text={block.text} /></p>;
          case "h3":
            return <h3 key={key}>{block.text}</h3>;
          case "list": {
            const items = block.items.map((li) => <li key={li}><RichText text={li} /></li>);
            return block.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>;
          }
          case "code":
            // Rendered as escaped text by React: examples are displayed, never executed.
            return (
              <pre key={key} tabIndex={0} aria-label={`${block.language} code example`}>
                <code data-language={block.language}>{block.content}</code>
              </pre>
            );
          case "table":
            return (
              <div key={key} className="table-scroll" role="region" aria-label={block.caption} tabIndex={0}>
                <table>
                  <caption>{block.caption}</caption>
                  <thead>
                    <tr>
                      {block.head.map((h) => <th key={h} scope="col">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={i} scope="row"><RichText text={cell} /></th>
                          ) : (
                            <td key={i} className={block.numeric?.includes(i) ? "num" : undefined}><RichText text={cell} /></td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "chart":
            return <ArticleChart key={key} chart={block.chart} />;
        }
      })}
    </>
  );
}
