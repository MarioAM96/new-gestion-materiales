import React from 'react'
import LoginForm from '../../components/login-form'
import { Card } from '@heroui/card'
import { Link } from '@heroui/link'

export const metadata = {
	title: 'Login',
}

export default function LoginPage() {
	return (
		<main style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
			<Card className="w-[480px] p-6">
				<h1 className="text-2xl font-semibold">Acceder</h1>
				<p className="text-sm text-default-600 mb-4">Ingresa tus credenciales para acceder al sistema.</p>
				<LoginForm />
			</Card>
		</main>
	)
}

