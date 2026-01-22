const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'https://api.tvmax.ec/api';
//const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://45.173.228.31:81/api';

export async function apiFetch(path: string, options: RequestInit = {}) {
	const cleanBase = API_BASE.replace(/\/$/, '');
	const url = cleanBase ? `${cleanBase}${path.startsWith('/') ? path : '/' + path}` : path;

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(options.headers as Record<string, string> || {}),
	};

	// Attach token from localStorage when available (client only)
	if (typeof window !== 'undefined') {
		try {
			const token = localStorage.getItem('token');
			if (token) headers['Authorization'] = `Bearer ${token}`;
		} catch (e) {
			// ignore
		}
	}

	const res = await fetch(url, { ...options, headers});
	if (!res.ok) {
		const contentType = res.headers.get('content-type') || '';
		let message: string;
		if (contentType.includes('application/json')) {
			try {
				const data = await res.json();
				message = data?.message || JSON.stringify(data);
			} catch (e) {
				message = res.statusText || String(res.status);
			}
		} else {
			message = await res.text();
		}
		const error: any = new Error(message || res.statusText || String(res.status));
		error.status = res.status;
		throw error;
	}

	const contentType = res.headers.get('content-type') || '';
	if (contentType.includes('application/json')) return res.json();
	return res.text();
}

export default apiFetch;

