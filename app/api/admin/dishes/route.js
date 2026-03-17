import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_TOKEN } from '../../../../lib/admin-auth';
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

// GET — return all menu data
export async function GET() {
  if (!isAuthed()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(readData());
}

// POST — add new dish
export async function POST(request) {
  if (!isAuthed()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { name, description, price, category } = await request.json();

  if (!name || !price || !category) {
    return NextResponse.json({ error: 'Заполните все обязательные поля' }, { status: 400 });
  }

  const data = readData();
  const prefix = category.slice(0, 3);
  const newDish = {
    id: `${prefix}-${Date.now()}`,
    name: name.trim(),
    description: description?.trim() || '',
    price: Number(price),
    category,
    active: true,
  };

  data.dishes.push(newDish);
  writeData(data);

  return NextResponse.json({ ok: true, dish: newDish });
}
