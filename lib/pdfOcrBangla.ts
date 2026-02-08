'use client';

import * as pdfjsLib from 'pdfjs-dist';
import Tesseract from 'tesseract.js';

// ✅ LOCAL worker (NO CDN)
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

export const extractBanglaTextFromPDF = async (
    file: File,
    onProgress?: (p: number) => void
): Promise<string> => {
    try {
        const buffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

        let result = '';

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({ scale: 2 });

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d')!;

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            await page.render({ canvasContext: ctx, viewport }).promise;

            const image = canvas.toDataURL('image/png');

            const {
                data: { text },
            } = await Tesseract.recognize(image, 'ben', {
                langPath: '/tesseract/tessdata',
                workerPath:
                    'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js',
                corePath:
                    'https://cdn.jsdelivr.net/npm/tesseract.js-core@5/tesseract-core.wasm.js',
                logger: m => {
                    if (m.progress && onProgress) {
                        const percent =
                            ((pageNum - 1) / pdf.numPages) * 100 +
                            m.progress * (100 / pdf.numPages);
                        onProgress(Math.round(percent));
                    }
                },
            });

            result += text + '\n\n';
        }

        return result.trim();
    } catch (err) {
        console.error('PDF OCR FAILED:', err);
        throw new Error('PDF পড়তে সমস্যা হয়েছে');
    }
};
