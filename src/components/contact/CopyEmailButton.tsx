'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

export function CopyEmailButton({
  email,
  compact = false,
}: {
  email: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email address copied' : `Copy ${email}`}
      title={copied ? 'Copied!' : 'Copy email address'}
      className={
        compact
          ? `inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
              copied
                ? 'border-[#f06445] bg-[#f06445]/15 text-[#f06445]'
                : 'border-white/15 bg-white/[0.03] text-[#aaa7a1] hover:border-[#f06445]/60 hover:text-white'
            }`
          : `inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border px-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
              copied
                ? 'border-[#f06445] bg-[#f06445] text-[#171717]'
                : 'border-white/10 bg-[#242424] text-[#c5c2bc] hover:border-[#f06445] hover:text-white'
            }`
      }
    >
      {copied ? (
        <>
          <Check size={compact ? 11 : 14} aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={compact ? 11 : 14} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
