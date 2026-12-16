'use client';

import { useRef, useState } from 'react';
import { uploadFile } from '@/lib/api/client';

export function CloudinaryUploadButton({ onUploaded, accept = 'image/*' }: { onUploaded: (url: string) => void; accept?: string }) { const input = useRef<HTMLInputElement>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); return <span className="inline-flex items-center gap-3"><button type="button" className="border border-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#f06445] hover:border-[#f06445] disabled:opacity-50" disabled={busy} onClick={() => input.current?.click()}>{busy ? 'Uploading…' : 'Upload to Cloudinary'}</button><input ref={input} className="hidden" type="file" accept={accept} onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; setBusy(true); setError(''); try { const result = await uploadFile(file); onUploaded(result.url); } catch (e) { setError(e instanceof Error ? e.message : 'Upload failed'); } finally { setBusy(false); if (input.current) input.current.value = ''; } }} />{error && <span className="text-[10px] text-red-300">{error}</span>}</span>; }
