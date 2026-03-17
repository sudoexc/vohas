import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_TOKEN } from '../../../../../lib/admin-auth';
import fs from 'fs';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'data', 'menu-data.json');

function readData() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function isAuthed() {
  const tok = cookies().get('adm_tok')?.value;
  return tok === ADMIN_TOKEN;
}

// PUT — update dish (toggle active, edit fields)
export async function PUT(request, { params }) {
  if (!isAuthed()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = params;
  const updates = await request.json();
  const data = readData();

  // Check dishes first, then dailySpecials
  let idx = data.dishes.findIndex((d) => d.id === id);
  if (idx !== -1) {
    data.dishes[idx] = { ...data.dishes[idx], ...updates };
    writeData(data);
    return NextResponse.json({ ok: true, dish: data.dishes[idx] });
  }

  idx = data.dailySpecials.findIndex((d) => d.id === id);
  if (idx !== -1) {
    data.dailySpecials[idx] = { ...data.dailySpecials[idx], ...updates };
    writeData(data);
    return NextResponse.json({ ok: true, dish: data.dailySpecials[idx] });
  }

  return NextResponse.json({ error: 'Блюдо не найдено' }, { status: 404 });
}

// DELETE — remove dish (only regular dishes, not specials)
export async function DELETE(request, { params }) {
  if (!isAuthed()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = params;
  const data = readData();

  const idx = data.dishes.findIndex((d) => d.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Блюдо не найдено' }, { status: 404 });

  data.dishes.splice(idx, 1);
  writeData(data);

  return NextResponse.json({ ok: true });
}
