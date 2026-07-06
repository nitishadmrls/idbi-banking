import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, mobile, pan, product } = body;

    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 1200));

    if (!name || !mobile || !pan) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        success: true, 
        applicationId: `APP-${Math.floor(Math.random() * 100000)}`,
        message: `Application submitted successfully for ${product}` 
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Bad request' },
      { status: 400 }
    );
  }
}
