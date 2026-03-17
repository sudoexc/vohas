import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_TOKEN } from '../../../../lib/admin-auth';

export async function POST(request) {
  const { username, password } = await request.json();

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const cookieStore = cookies();
    cookieStore.set('adm_tok', ADMIN_TOKEN, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { ok: false, error: 'Неверный логин или пароль' },
    { status: 401 }
  );
}
