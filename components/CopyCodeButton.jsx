'use client';

import { useState } from 'react';

export default function CopyCodeButton({ code }) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);

            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Gagal menyalin kode:', error);
        }
    }

    return (
        <button
            type="button"
            className="copyCodeButton"
            onClick={handleCopy}
        >
            {copied ? 'Copied!' : 'Copy'}
        </button>
    );
}
