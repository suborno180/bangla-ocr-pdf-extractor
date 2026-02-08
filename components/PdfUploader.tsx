'use client';

import { useState } from 'react';
import { extractBanglaTextFromPDF } from '@/lib/pdfOcrBangla';

export default function PdfUploader() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = async (file: File) => {
    setLoading(true);
    setText('');

    try {
      const result = await extractBanglaTextFromPDF(file, setProgress);
      setText(result);
    } catch (e) {
      alert('PDF পড়তে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <input
        type="file"
        accept="application/pdf"
        onChange={e => e.target.files && handleFile(e.target.files[0])}
      />

      {loading && <p>Processing: {progress}%</p>}

      {text && (
        <textarea
          value={text}
          readOnly
          style={{ width: '100%', height: 400, marginTop: 20 }}
        />
      )}
    </div>
  );
}
