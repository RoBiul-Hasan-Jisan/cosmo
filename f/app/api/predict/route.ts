import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { essay } = body;

    if (!essay) {
      return NextResponse.json(
        { error: 'No text provided' },
        { status: 400 }
      );
    }

    // Create form data for Flask backend
    const formData = new URLSearchParams();
    formData.append('essay', essay);

    // Call Flask backend
    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Flask server error: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('[v0] Predict API error:', error);
    return NextResponse.json(
      { error: 'Failed to connect to prediction service' },
      { status: 500 }
    );
  }
}
