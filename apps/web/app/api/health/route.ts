import { NextResponse } from 'next/server';

// Answer browser CORS preflight ("May I connect?") checks cleanly
export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

// Answer simple GET requests asking whether our Next.js backend is awake
export async function GET() {
  console.log('[CodeFrame API] GET /api/health');

  return NextResponse.json({
    status: 'ok',
    service: 'codeframe-api',
    timestamp: new Date().toISOString(),
  });
}
  console.log("a");
