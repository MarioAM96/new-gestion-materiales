import { NextResponse } from 'next/server';
import apiFetch from '@/services/api';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        // Forward credentials to backend (reuse apiFetch)
        const data = await apiFetch('/get-user/1UliJqH6oNuZEk6l72r7alxHe5QOyYGS6ZzS8NtyfYP4/materiales-fibramax-65bb0c225f90.json', {
            method: 'POST',
            body: JSON.stringify(body),
        });

        const token = (data as any).token;
        const username = (data as any).username || (data as any).usernaame || '';
        const rol = (data as any).rol || '';

        const res = NextResponse.json({ ok: true, username, rol });

        if (token) {
            res.cookies.set('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
            });
        }

        return res;
    } catch (err: any) {
        const message = err?.message || 'Login failed';
        return NextResponse.json({ ok: false, message }, { status: 400 });
    }
}
