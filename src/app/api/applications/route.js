import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), '.data');
const APPS_FILE = path.join(DATA_DIR, 'applications.json');

async function readApplications() {
  try {
    const raw = await fs.readFile(APPS_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeApplications(apps) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(APPS_FILE, JSON.stringify(apps, null, 2), 'utf8');
}

export async function GET() {
  const apps = await readApplications();
  return NextResponse.json({ count: apps.length, applications: apps });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, domain, college } = body || {};

    if (!fullName || !email) {
      return NextResponse.json(
        { error: 'Full name and email are required.' },
        { status: 400 }
      );
    }

    const apps = await readApplications();
    const newApp = {
      id: `NTI-${Date.now().toString(36).toUpperCase()}`,
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : '',
      domain: domain ? String(domain).trim() : 'Full Stack Web Development',
      college: college ? String(college).trim() : '',
      status: 'APPLIED',
      createdAt: new Date().toISOString(),
    };

    apps.unshift(newApp);
    await writeApplications(apps);

    return NextResponse.json({ success: true, application: newApp }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to save application.', details: err.message },
      { status: 500 }
    );
  }
}
