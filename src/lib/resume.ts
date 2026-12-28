import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { projects, type Project } from "@/lib/data";

/**
 * The original resume PDF is kept as a pixel-perfect template.
 * Its Projects section already contains these three projects; any new project
 * added to the `projects` array in `src/lib/data.ts` is appended below them in
 * the same layout and typography.
 */
const TEMPLATE_PROJECT_SLUGS = new Set([
  "hr-analytics-dashboard",
  "sales-analytics-dashboard",
  "customer-churn-analysis",
]);

const TEMPLATE_PATH = path.join(process.cwd(), "src", "lib", "resume-template.pdf");
const REGULAR_FONT_PATH = path.join(
  process.cwd(),
  "src",
  "lib",
  "fonts",
  "Roboto-Regular.ttf",
);
const BOLD_FONT_PATH = path.join(
  process.cwd(),
  "src",
  "lib",
  "fonts",
  "Roboto-Bold.ttf",
);

// Layout values measured from the Projects section of the original template.
const TITLE_X = 59.4;
const TITLE_SIZE = 12.29;
const LINK_RIGHT_X = 522.2;
const LINK_SIZE = 10.37;
const TEXT_X = 76.5;
const BULLET_X = 67.1;
const BULLET_RADIUS = 1.5;
const BODY_SIZE = 10.05;
const LINE_HEIGHT = 14.6;
const TITLE_TO_BODY = 18;
const PROJECT_GAP = 24;
const BODY_WIDTH = 450;
const FIRST_PROJECT_BASELINE = 631.8;
const BOTTOM_LIMIT = 800;
const CONTINUATION_TOP = 72;

const black = rgb(0, 0, 0);
const linkColor = rgb(30 / 255, 30 / 255, 30 / 255);

type Fonts = { regular: PDFFont; bold: PDFFont };

function clean(value: string) {
  return value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u00a0/g, " ")
    .replace(/[^\t\n\r\x20-\x7E\xA0-\xFF]/g, "");
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = clean(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      current = "";
    }

    if (font.widthOfTextAtSize(word, size) > maxWidth) {
      let chunk = "";
      for (const char of word) {
        if (chunk && font.widthOfTextAtSize(chunk + char, size) > maxWidth) {
          lines.push(chunk);
          chunk = char;
        } else {
          chunk += char;
        }
      }
      current = chunk;
    } else {
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines;
}

function pageTop(pdfPage: PDFPage) {
  const box = pdfPage.getMediaBox();
  return box.y + box.height;
}

function drawProject(
  pdfPage: PDFPage,
  fonts: Fonts,
  project: Project,
  titleBaselineTop: number,
) {
  const top = pageTop(pdfPage);
  const toPdfY = (topY: number) => top - topY;

  pdfPage.drawText(clean(project.title), {
    x: TITLE_X,
    y: toPdfY(titleBaselineTop),
    size: TITLE_SIZE,
    font: fonts.bold,
    color: black,
  });

  const titleWidth = fonts.bold.widthOfTextAtSize(clean(project.title), TITLE_SIZE);
  const maxLinkWidth = Math.max(80, LINK_RIGHT_X - (TITLE_X + titleWidth + 16));
  const link = clean(project.link);
  let linkSize = LINK_SIZE;
  while (
    fonts.regular.widthOfTextAtSize(link, linkSize) > maxLinkWidth &&
    linkSize > 7.2
  ) {
    linkSize -= 0.2;
  }
  const linkWidth = fonts.regular.widthOfTextAtSize(link, linkSize);
  pdfPage.drawText(link, {
    x: LINK_RIGHT_X - linkWidth,
    y: toPdfY(titleBaselineTop - 0.8),
    size: linkSize,
    font: fonts.regular,
    color: linkColor,
  });

  const bullets = [project.description, ...project.highlights];
  let baselineTop = titleBaselineTop + TITLE_TO_BODY;

  for (const bullet of bullets) {
    const lines = wrapText(bullet, fonts.regular, BODY_SIZE, BODY_WIDTH);
    lines.forEach((line, index) => {
      if (index === 0) {
        pdfPage.drawCircle({
          x: BULLET_X,
          y: toPdfY(baselineTop - 2.25),
          size: BULLET_RADIUS,
          color: black,
        });
      }
      pdfPage.drawText(line, {
        x: TEXT_X,
        y: toPdfY(baselineTop),
        size: BODY_SIZE,
        font: fonts.regular,
        color: black,
      });
      baselineTop += LINE_HEIGHT;
    });
  }

  return baselineTop - LINE_HEIGHT;
}

export async function generateResumePdf(): Promise<Uint8Array> {
  const templateBytes = await readFile(TEMPLATE_PATH);
  const nextProjects = projects.filter(
    (project) => !TEMPLATE_PROJECT_SLUGS.has(project.slug),
  );

  if (nextProjects.length === 0) return templateBytes;

  const [regularBytes, boldBytes] = await Promise.all([
    readFile(REGULAR_FONT_PATH),
    readFile(BOLD_FONT_PATH),
  ]);

  const doc = await PDFDocument.load(templateBytes);
  doc.registerFontkit(fontkit);
  const fonts: Fonts = {
    regular: await doc.embedFont(regularBytes, { subset: true }),
    bold: await doc.embedFont(boldBytes, { subset: true }),
  };

  let pdfPage = doc.getPage(1);
  let nextBaseline = FIRST_PROJECT_BASELINE;

  for (const project of nextProjects) {
    const bullets = [project.description, ...project.highlights];
    const lineCount = bullets.reduce(
      (count, bullet) =>
        count + wrapText(bullet, fonts.regular, BODY_SIZE, BODY_WIDTH).length,
      0,
    );
    const estimatedBottom =
      nextBaseline + TITLE_TO_BODY + lineCount * LINE_HEIGHT;
    if (estimatedBottom > BOTTOM_LIMIT) {
      pdfPage = doc.addPage([595.5, 842.25]);
      nextBaseline = CONTINUATION_TOP;
    }

    const lastBaseline = drawProject(pdfPage, fonts, project, nextBaseline);
    nextBaseline = lastBaseline + PROJECT_GAP;
  }

  return doc.save();
}
