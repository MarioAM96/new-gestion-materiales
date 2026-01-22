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

export async function login(email: string, password: string, opts?: { save?: boolean }): Promise<LoginResponse> {
	const res = await apiFetch('/get-user/1UliJqH6oNuZEk6l72r7alxHe5QOyYGS6ZzS8NtyfYP4/materiales-fibramax-65bb0c225f90.json', {
		method: 'POST',
		body: JSON.stringify({ email, password }),
	});
    
	if (res && (res as any).token && opts?.save !== false) {
		if (typeof window !== 'undefined') {
			try {
				localStorage.setItem('token', (res as any).token);
				localStorage.setItem('username', (res as any).username || (res as any).usernaame || '');
				localStorage.setItem('rol', (res as any).rol || '');
			} catch (e) {
				// ignore
			}
		}
	}

	return res as LoginResponse;
}

export function setToken(token: string) {
	if (typeof window !== 'undefined') localStorage.setItem('token', token);
}

export function getToken(): string | null {
	if (typeof window === 'undefined') return null;
	return localStorage.getItem('token');
}

export function logout() {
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

