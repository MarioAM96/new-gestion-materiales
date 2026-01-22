import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  // Delete token cookie
  res.cookies.set('token', '', { path: '/', expires: new Date(0) });
  return res;
}
