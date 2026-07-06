import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Hardcoded mock validation
    if (username === 'testuser' && password === 'password123') {
      return NextResponse.json(
        { success: true, token: 'mock-jwt-token-12345', message: 'Login successful' },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid username or password' },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Bad request' },
      { status: 400 }
    );
  }
}
