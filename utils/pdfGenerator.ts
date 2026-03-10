import { jsPDF } from "jspdf";
import { Slide } from "../types";

export const generatePDF = (concept: string, slides: Slide[]) => {
  // LinkedIn Best Practice: 4:5 Portrait Aspect Ratio (1080x1350)
  // We use mm units. 1080px ~= 216mm width. 1350px ~= 270mm height.
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [216, 270] // 4:5 aspect ratio (Optimized for Mobile LinkedIn)
  });

  const pageWidth = 216;
  const pageHeight = 270;
  const margin = 18; // Generous margin for pro look

  slides.forEach((slide, index) => {
    if (index > 0) {
      doc.addPage();
    }

    // -- Background --
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    // -- Typography (Top Section) --
    doc.setTextColor(0, 0, 0); // Pure Black for high contrast
    doc.setFont("helvetica", "bold");
    doc.setFontSize(26); // Slightly reduced from 28 to ensure 2-line fit
    
    // Text Wrapping
    const maxTextWidth = pageWidth - (margin * 2);
    const textLines = doc.splitTextToSize(slide.text, maxTextWidth);
    
    // Positioning
    // Place text starting near the top margin
    const textTopStart = 30; 
    doc.text(textLines, pageWidth / 2, textTopStart, { align: "center", lineHeightFactor: 1.4 });

    // -- Image (Main Visual) --
    // We want a massive square image.
    const imgSize = pageWidth - (margin * 2); // 180mm
    
    // Calculate Y to anchor the image exactly to the bottom margin
    // This prevents it from going off-page.
    // 270 - 18 - 180 = 72mm. Image starts at Y=72.
    const imgY = pageHeight - margin - imgSize; 
    
    if (slide.imageData) {
      try {
        // Add subtle border effect
        doc.setDrawColor(240, 240, 240);
        doc.setLineWidth(1);
        doc.rect(margin - 1, imgY - 1, imgSize + 2, imgSize + 2); 
        
        doc.addImage(slide.imageData, "PNG", margin, imgY, imgSize, imgSize); 
      } catch (e) {
        console.error("Could not add image to PDF", e);
      }
    }
  });

  // Clean filename
  const filename = `${concept.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_carousel.pdf`;
  doc.save(filename);
};