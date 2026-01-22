import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || null;
  // You can also validate token server-side here if needed
  if (token) return NextResponse.json({ authenticated: true });
  return NextResponse.json({ authenticated: false });
}
