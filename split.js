import fs from "fs";
import { PDFDocument } from "pdf-lib";

async function splitPDF(inputPath, outputFolder) {
  // Load the existing PDF
  const existingPdfBytes = fs.readFileSync(inputPath);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  const totalPages = pdfDoc.getPageCount();
  console.log(`Total pages: ${totalPages}`);

  // Loop through each page
  for (let i = 0; i < totalPages; i++) {
    // Create a new PDF for this single page
    const newPdf = await PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
    newPdf.addPage(copiedPage);

    // Save this single-page PDF
    const pdfBytes = await newPdf.save();
    const outputPath = `${outputFolder}/page_${i + 1}.pdf`;
    fs.writeFileSync(outputPath, pdfBytes);

    console.log(`Saved: ${outputPath}`);
  }
}

// Example usage
const inputFile = "input.pdf";      // path to your PDF
const outputDir = "./output_pages"; // folder to store split pages

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

splitPDF(inputFile, outputDir)
  .then(() => console.log("PDF successfully split!"))
  .catch(err => console.error(err));
