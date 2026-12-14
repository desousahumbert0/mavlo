/** Writes the blocks found by pdf-text.ts to a .docx file with the `docx` library (loaded only when converting). */
import type { Block } from "./pdf-text";

export async function blocksToDocx(pages: Block[][], title: string): Promise<Blob> {
  const d = await import("docx");
  const children: InstanceType<typeof d.Paragraph>[] = [];
  const heading = { heading1: d.HeadingLevel.HEADING_1, heading2: d.HeadingLevel.HEADING_2, heading3: d.HeadingLevel.HEADING_3 } as const;
  pages.forEach((blocks, pageIndex) => {
    let first = pageIndex > 0;
    if (blocks.length === 0 && pageIndex > 0) children.push(new d.Paragraph({ pageBreakBefore: true, children: [] }));
    for (const b of blocks) {
      const pageBreakBefore = first;
      first = false;
      if (b.kind === "bullet") children.push(new d.Paragraph({ text: b.text, bullet: { level: 0 }, pageBreakBefore, spacing: { after: 60 } }));
      else if (b.kind === "paragraph") children.push(new d.Paragraph({ children: [new d.TextRun(b.text)], pageBreakBefore, spacing: { after: 160, line: 276 } }));
      else children.push(new d.Paragraph({ text: b.text, heading: heading[b.kind], pageBreakBefore, spacing: { before: 200, after: 120 } }));
    }
  });
  if (children.length === 0) children.push(new d.Paragraph({ children: [] }));
  const doc = new d.Document({
    title,
    creator: "Mavlo",
    styles: { default: { document: { run: { font: "Calibri", size: 22 } } } },
    sections: [{ children }],
  });
  return d.Packer.toBlob(doc);
}
