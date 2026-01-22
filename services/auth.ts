import apiFetch from './api';

export type LoginResponse = {
	status?: boolean;
	response?: string;
	username?: string;
	usernaame?: string;
	rol?: string;
	token?: string;
	[key: string]: any;
};

export async function login(email: string, password: string): Promise<LoginResponse> {
	// Call internal API route which sets an HttpOnly cookie on success
	const res = await fetch('/api/auth/login', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email, password }),
	});

	const data = await res.json();
	if (!res.ok) throw new Error(data?.message || 'Login failed');
	return data as LoginResponse;
}

export function setToken(token: string) {
	// Deprecated when using HttpOnly cookies; kept for backward compatibility
	if (typeof window !== 'undefined') localStorage.setItem('token', token);
}

export function getToken(): string | null {
	if (typeof window === 'undefined') return null;
	try {
		return localStorage.getItem('token');
	} catch (e) {
		return null;
	}
}

export async function isAuthenticated(): Promise<boolean> {
	if (typeof window === 'undefined') return false;
	try {
		const res = await fetch('/api/auth/session');
		if (!res.ok) return false;
		const data = await res.json();
		return Boolean(data?.authenticated);
	} catch (e) {
		return false;
	}
}

export async function logout() {
	// Call server to clear HttpOnly cookie
	try {
		await fetch('/api/auth/logout', { method: 'POST' });
	} catch (e) {
		// ignore
	}
	// Clear any client-side leftovers
	if (typeof window !== 'undefined') {
		try {
			localStorage.removeItem('token');
			localStorage.removeItem('username');
			localStorage.removeItem('rol');
		} catch (e) {
			// ignore
		}
	}
}

export default { login, setToken, getToken, logout };

