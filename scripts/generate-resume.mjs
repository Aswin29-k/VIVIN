import { mkdir, writeFile } from "node:fs/promises";

const rows = [];
const add = (text, style = "body") => rows.push({ text, style });

add("VIVIN LENIN O.", "name");
add("MECHANICAL DESIGN  |  3D CAD MODELLING  |  PRODUCT DEVELOPMENT");
add("Trichy, Tamil Nadu  |  +91 8072519015  |  vivinlenin.ociya2005@gmail.com");
add("linkedin.com/in/vivin-lenin-a49a70387");
add("");
add("PROFILE", "heading");
add(
  "Mechanical Engineering graduate with a strong interest in mechanical design, 3D modelling, product development and engineering visualization. Experienced in converting concepts into detailed CAD models, assemblies, product enclosures and engineering drawings.",
);
add("");
add("EXPERIENCE", "heading");
add("CARE AICET Idea Lab — Mechanical Design & Product Development Intern | Jun 2026–Present");
add("Develop CAD models, simulation outputs and technical documentation for Mechanical Mobber, Kerb Cleaner and an Automatic Toothpaste Dispensing Brush.");
add("National Institute of Technology Tiruchirappalli — Research Intern | May–Aug 2024");
add("Supported PCM roofing tile material preparation, fabrication and thermal-performance experiments.");
add("TryCAE Industrial Engineering — Mechanical Design Intern | Jun 2025");
add("Created 3D mechanical component models using SolidWorks.");
add("");
add("SELECTED PROJECTS", "heading");
add("Multi-Size Bobbin Handling Mechanism — Modified SolidWorks forklift arm for handling multiple bobbin sizes without manual fork adjustment.");
add("Silent Oscillator — Bladeless wind-energy prototype with piezoelectric elements, tested to a maximum output of 20 V.");
add("Document Transport AGV — ESP8266 line-following prototype for automated document transport using Arduino IDE.");
add("");
add("PUBLICATION & CREDENTIALS", "heading");
add("SAE Technical Paper 2025-28-0112 — Characterization of Mechanical, Thermal, and Chemical Properties of Natural Fiber Composites: A Case Study of Bamboo Leaves and Coconut Leaves.");
add("CSWP, Dassault Systèmes | Bajaj Manufacturing Systems, Bajaj Auto (2026)");
add("");
add("PATENTS", "heading");
add("Smart Composite Table Tennis Racket · Mechanical Agricultural Weeder · Pedal-Powered Watercraft · Slam Dunk Bin");
add("");
add("SKILLS & EDUCATION", "heading");
add("SolidWorks (CSWP), AutoCAD, Fusion 360, Bambu Studio, RDWorks, Arduino IDE, ANSYS Workbench");
add("B.E. Mechanical Engineering — CARE College of Engineering | 2026 | CGPA: 7.33/10");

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
