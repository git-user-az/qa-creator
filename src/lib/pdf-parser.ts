import { getDocumentProxy, extractText } from 'unpdf';

/**
 * Extracts text content from a PDF file buffer using unpdf (pdf.js).
 * Processes all pages and returns concatenated text.
 * @param buffer - PDF file as ArrayBuffer
 * @returns Extracted text content
 * @throws Error if PDF parsing fails
 */
export async function extractTextFromPDF(buffer: ArrayBuffer): Promise<string> {
  try {
    // unpdf is framework-agnostic and works in Next.js 16/Turbopack
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const result = await extractText(pdf);
    
    // Ensure text is a string (handle array if necessary)
    const text = Array.isArray(result.text) ? result.text.join('\n') : (result.text || '');

    if (!text || text.trim().length === 0) {
      throw new Error('No text content found in the PDF. The file may be scanned images or contain no selectable text.');
    }

    return text.trim();
  } catch (error: any) {
    console.error('PDF extraction error:', error);
    throw new Error(`Failed to extract text from PDF: ${error.message || 'Unknown error'}`);
  }
}
