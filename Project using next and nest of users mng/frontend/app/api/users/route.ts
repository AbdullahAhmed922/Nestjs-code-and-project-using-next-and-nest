import { NextResponse } from 'next/server';
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3001';
export async function GET() {
  try {
    const res = await fetch(`${API_BASE_URL}/user`);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error('API Route: Proxy error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('API Route: Forwarding POST request to', `${API_BASE_URL}/user`);
    const res = await fetch(`${API_BASE_URL}/user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    console.log('API Route: Backend response status:', res.status);

    if (!res.ok) {
      const text = await res.text();
      console.error('API Route: Backend error response:', text);
      return NextResponse.json({ message: `Backend Error: ${res.statusText}` }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error('API Route: Proxy error:', error);
    return NextResponse.json({ message: 'Internal Server Error: Failed to connect to backend', error: String(error) }, { status: 500 });
  }
}

