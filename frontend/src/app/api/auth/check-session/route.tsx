import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const token = req.cookies.get('sessionid');
  if (!token) 
    return new Response(null, { status: 401 });
  return new Response(null, { status: 200 });
}
