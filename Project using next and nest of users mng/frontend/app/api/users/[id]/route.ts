
import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3001';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const id = (await params).id;
    try {
        const res = await fetch(`${API_BASE_URL}/user/${id}`);
        if (!res.ok) {
            return NextResponse.json({ message: 'User not found' }, { status: res.status });
        }
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch (error) {
        console.error('API Route [id]: Proxy error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const id = (await params).id;
    try {
        const body = await request.json();
        const res = await fetch(`${API_BASE_URL}/user/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const text = await res.text();
            return NextResponse.json({ message: res.statusText, detail: text }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch (error) {
        console.error('API Route [id] PATCH: Proxy error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const id = (await params).id;
    try {
        const res = await fetch(`${API_BASE_URL}/user/${id}`, {
            method: 'DELETE',
        });

        if (!res.ok) {
            return NextResponse.json({ message: 'Failed to delete' }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch (error) {
        console.error('API Route [id] DELETE: Proxy error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
