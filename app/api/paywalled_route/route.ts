import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    message: "This is a protected API route",
    timestamp: new Date().toISOString(),
    data: {
      example: "This data is only accessible after paying 0.01 USDT on BSC",
      features: [
        "Protected by h402 middleware",
        "Requires payment in USDT",
        "Uses BSC network",
        "Exact payment scheme"
      ]
    }
  });
}

export async function POST() {
  return NextResponse.json({
    message: "POST requests are also protected",
    timestamp: new Date().toISOString(),
    received: true
  });
}
