'use client';

import { useRef, useState } from 'react';
import { uploadFile } from '@/lib/api/client';
import { AdminButton, useAdminToast } from './Feedback';

export function CloudinaryUploadButton({ onUploaded, accept = 'image/*' }: { onUploaded: (url: string) => void; accept?: string }) {
	const input = useRef<HTMLInputElement>(null);
	const [busy, setBusy] = useState(false);
	const [progress, setProgress] = useState<number | null>(null);
	const [error, setError] = useState('');
	const notify = useAdminToast();

	const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;
		const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'];
		if (!allowedTypes.includes(file.type) || (accept === 'image/*' && file.type === 'application/pdf')) {
			setError('Choose a JPG, PNG, WEBP, GIF, or PDF file supported by this field.');
			event.target.value = '';
			return;
		}
		if (file.size > 10 * 1024 * 1024) {
			setError('Files must be 10MB or smaller.');
			event.target.value = '';
			return;
		}

		setBusy(true);
		setProgress(null);
		setError('');
		try {
			const result = await uploadFile(file, setProgress);
			onUploaded(result.url);
			notify('Upload completed successfully.');
		} catch (uploadError) {
			const message = uploadError instanceof Error ? uploadError.message : 'Upload failed. Try again.';
			setError(message);
			setProgress(null);
		} finally {
			setBusy(false);
			event.target.value = '';
		}
	};

	return <div className="inline-flex max-w-full flex-wrap items-center gap-3">
		<AdminButton type="button" variant="secondary" disabled={busy} onClick={() => input.current?.click()}>{busy ? 'Uploading…' : 'Upload file'}</AdminButton>
		<input ref={input} className="sr-only" type="file" accept={accept} aria-label="Choose a file to upload" onChange={upload} />
		{busy && progress === null && <span role="status" className="text-xs text-[#c5c2bc]">Uploading…</span>}
		{busy && progress !== null && <div className="min-w-32 flex-1" role="group" aria-label="Upload progress"><div className="h-1.5 overflow-hidden bg-white/10" role="progressbar" aria-label="Upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full bg-[#f06445] transition-[width]" style={{ width: `${progress}%` }} /></div><p className="mt-1 text-xs text-[#c5c2bc]">{progress === 99 ? 'Finishing upload…' : `Uploading: ${progress}%`}</p></div>}
		{progress === 100 && !busy && <span role="status" className="text-xs text-emerald-200">Upload complete.</span>}
		{error && <span role="alert" className="max-w-full text-xs text-red-300">{error}</span>}
	</div>;
}
