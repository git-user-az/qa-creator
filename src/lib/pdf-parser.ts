/**
 * PDF text extraction utility.
 * Uses pdf-parse to extract text content from PDF files.
 */

/**
 * Extracts text content from a PDF file buffer.
 * Processes all pages and returns concatenated text.
 * @param buffer - PDF file as ArrayBuffer
 * @returns Extracted text content
 * @throws Error if PDF parsing fails
 */
export async function extractTextFromPDF(buffer: ArrayBuffer): Promise<string> {
  // Dynamic import to avoid bundling issues with pdf-parse
  const pdfParse = (await import('pdf-parse')).default;

  const uint8Array = new Uint8Array(buffer);
  const nodeBuffer = Buffer.from(uint8Array);

  const result = await pdfParse(nodeBuffer);

  if (!result.text || result.text.trim().length === 0) {
    throw new Error('No text content found in the PDF. The file may be scanned images — try uploading as an image instead.');
  }

  return result.text.trim();
}
