"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../services/auth";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";

function isValidEmail(email: string) {
	return /\S+@\S+\.\S+/.test(email);
}

export default function LoginForm() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		// if (!isValidEmail(email)) {
		// 	setError('Ingresa un correo válido.');
		// 	return;
		// }
		// if (password.length < 6) {
		// 	setError('La contraseña debe tener al menos 6 caracteres.');
		// 	return;
		// }

		setLoading(true);
		try {
			const res = await login(email, password);
			if ((res as any).ok) {
				if (typeof window !== 'undefined') window.dispatchEvent(new Event('authChanged'));
				router.push('/docs');
			} else {
				setError((res as any).message || 'Credenciales incorrectas.');
			}
		} catch (err: any) {
			setError(err?.message || 'Error en el login');
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} style={{ maxWidth: 420, width: '100%' }} aria-label="login-form">
			<Input
				id="email"
				label="Correo"
				labelPlacement="outside"
				placeholder="tu@ejemplo.com"
				value={email}
				onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
				required
				classNames={{ inputWrapper: 'mb-3', input: 'w-full' }}
			//type="email"
			/>

			<Input
				id="password"
				label="Contraseña"
				labelPlacement="outside"
				placeholder="●●●●●●"
				value={password}
				onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
				required
				minLength={4}
				classNames={{ inputWrapper: 'mb-3', input: 'w-full' }}
				type="password"
			/>

			{error && (
				<div role="alert" style={{ color: 'var(--danger, #ef4444)', marginBottom: 12 }}>{error}</div>
			)}

			<Button type="submit" className="w-full" disabled={loading}>
				{loading ? 'Ingresando...' : 'Ingresar'}
			</Button>

			<div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
				<Link href="/forgot-password">¿Olvidaste tu contraseña?</Link>
				<Link href="/register">Crear cuenta</Link>
			</div>
		</form>
	);
}

