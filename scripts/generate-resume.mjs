import { mkdir, writeFile } from "node:fs/promises";

const rows = [];
const add = (text, style = "body") => rows.push({ text, style });

add("VIVIN LENIN O.", "name");
add("MECHANICAL DESIGN  |  3D CAD MODELLING  |  PRODUCT DEVELOPMENT");
add("Tiruchirappalli, Tamil Nadu  |  vivinlenin.ociya2005@gmail.com");
add("linkedin.com/in/vivin-lenin-a49a70387");
add("");
add("PROFILE", "heading");
add(
  "Mechanical Engineering student interested in mechanical design, 3D modelling, product development and engineering visualization. Focused on detailed CAD models, assemblies, product enclosures and engineering drawings.",
);
add("");
add("DESIGN EXPERTISE", "heading");
add("3D part modelling · Mechanical assembly modelling · Product enclosure design · Mechanical fixture design · Sheet metal design · Exploded assembly views · Engineering drawings · Product visualization · Component detailing");
add("");
add("SELECTED DESIGN WORK", "heading");
add("Mechanical Fixture Design — Fixture assembly with supporting base, vertical members and connecting mechanical components.");
add("Royal Tech Enclosure — Compact enclosure concept with external profile, internal housing geometry and component features.");
add("Slam Dunk Bin — A basketball-themed dustbin uses a hoop and net to make waste disposal fun and encourage a clean area.");
add("Table Tennis Racket Design — 3D racket blade and handle geometry.");
add("Piston and Crankshaft Assembly — Piston, crankshaft and connected component arrangement.");
add("Jaggery Grater — A compact, easy-to-clean mechanical grater safely shreds solid jaggery into fine, uniform pieces with minimal effort.");
add("");
add("CAD MODELLING & TECHNICAL DRAWINGS", "heading");
add("Individual component modelling · Assembly creation and positioning · Exploded views · Orthographic views · Isometric visualization · Dimensioned engineering drawings · Design detailing");
add("");
add("SOFTWARE & TOOLS", "heading");
add("SolidWorks — Intermediate · AutoCAD — Intermediate · Fusion 360 — Basic · ANSYS Workbench — Basic · Bambu Studio — Intermediate · RDWorks — Intermediate");
add("");
add("DESIGN PHILOSOPHY", "heading");
add("Design. Develop. Refine. Good mechanical design combines functionality, simplicity, manufacturability and visual clarity. Well-structured CAD models communicate design intent and support practical product development.");

function wrap(text, maxLength = 112) {
  if (!text) return [""];
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function escapePdf(text) {
  return text.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}

const commands = [];
let y = 754;
for (const row of rows) {
  if (!row.text) {
    y -= 6;
    continue;
  }
  const font = row.style === "name" || row.style === "heading" ? "F2" : "F1";
  const size = row.style === "name" ? 21 : row.style === "heading" ? 10 : 8;
  const color = row.style === "heading" ? "0.68 0.48 0.20 rg" : "0.12 0.17 0.20 rg";
  for (const line of wrap(row.text)) {
    commands.push(`BT ${color} /${font} ${size} Tf 48 ${y} Td (${escapePdf(line)}) Tj ET`);
    y -= row.style === "heading" ? 16 : row.style === "name" ? 26 : 12;
  }
}

if (y < 40) {
  throw new Error(`Resume content exceeds one page (bottom margin at ${y} pt).`);
}

const stream = commands.join("\n");
const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(stream, "ascii")} >>\nstream\n${stream}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let index = 0; index < objects.length; index += 1) {
  offsets.push(Buffer.byteLength(pdf, "ascii"));
  pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
}
const xrefOffset = Buffer.byteLength(pdf, "ascii");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

await mkdir(new URL("../public/", import.meta.url), { recursive: true });
await writeFile(new URL("../public/vivin-lenin-o-resume.pdf", import.meta.url), pdf, "ascii");
console.log("Created public/vivin-lenin-o-resume.pdf");
