// Every markdown image becomes a numbered figure: <figure><img><figcaption>Figura N. alt</figcaption></figure>
import { visit } from "unist-util-visit";

export default function figuras() {
  return (tree) => {
    let n = 0;
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName !== "p" || !parent) return;
      const kids = node.children.filter((c) => !(c.type === "text" && !c.value.trim()));
      if (kids.length !== 1 || kids[0].type !== "element" || kids[0].tagName !== "img") return;
      const img = kids[0];
      const alt = img.properties?.alt || "";
      n += 1;
      parent.children[index] = {
        type: "element",
        tagName: "figure",
        properties: { id: `figura-${n}` },
        children: [
          img,
          {
            type: "element",
            tagName: "figcaption",
            properties: {},
            children: [
              { type: "element", tagName: "span", properties: { className: ["fig-n"] }, children: [{ type: "text", value: `Figura ${n}. ` }] },
              { type: "text", value: String(alt) },
            ],
          },
        ],
      };
    });
  };
}
