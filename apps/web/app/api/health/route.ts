import { NextResponse } from 'next/server';

// Answer browser CORS preflight ("May I connect?") checks cleanly
export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function GET() {
  const object = {
    string: "print hello"
  }

  console.log(object);
  
  
  return NextResponse.json(object)
  // [YOUR TURN] Log in the server terminal and return an OK JSON response:
  // 1. console.log('[CodeFrame API] GET /api/health');
  // 2. return NextResponse.json({
  //      status: 'ok',
  //      service: 'codeframe-api',
  //      timestamp: new Date().toISOString(),
  //    });
}
  console.log("a");
