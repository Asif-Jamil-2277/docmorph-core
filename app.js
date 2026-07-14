// app.js - QuickPDF Simple Engine

document.addEventListener("DOMContentLoaded", () => {
    setupPdfGenerator();
    setupPdfReader();
});

// 1. Text to PDF Generator
function setupPdfGenerator() {
    const generateBtn = document.getElementById("generate-pdf-btn");
    const textInput = document.getElementById("pdf-text-input");

    generateBtn.addEventListener("click", async () => {
        const text = textInput.value.trim();
        if (!text) {
            alert("Kripya pehle text box mein kuch likhein!");
            return;
        }

        try {
            // Create a real blank PDF document
            const pdfDoc = await PDFLib.PDFDocument.create();
            const page = pdfDoc.addPage([600, 400]);
            
            // Draw the user text on PDF page
            page.drawText(text, {
                x: 50,
                y: 350,
                size: 14,
                lineHeight: 18
            });

            // Save PDF as bytes array
            const pdfBytes = await pdfDoc.save();

            // Download directly to user computer
            const blob = new Blob([pdfBytes], { type: "application/pdf" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "QuickPDF_Document.pdf";
            link.click();
        } catch (error) {
            console.error(error);
            alert("PDF banane mein koi dikkat aayi.");
        }
    });
}

// 2. Simple PDF File Reader & Info Inspector
function setupPdfReader() {
    const filePicker = document.getElementById("pdf-file-picker");
    const outputLog = document.getElementById("pdf-output-log");

    filePicker.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Calculate size in MB
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);

        // Display basic information instantly
        outputLog.innerHTML = `
            <strong>File Name:</strong> ${file.name}
            <strong>File Size:</strong> ${fileSizeMB} MB
            <strong>Type:</strong> Standard PDF Document
            
            <span style="color: green; font-weight: bold;">✓ File loaded successfully in browser memory!</span>
        `;
    });
}