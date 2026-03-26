import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  const { db } = await connectToDatabase();
  const landingPage = await db.collection('landingPage').findOne({});
  return NextResponse.json(landingPage || {});
}

export async function POST(request: Request) {
  const data = await request.json();
  const { db } = await connectToDatabase();
  
  // Upsert landing page settings
  await db.collection('landingPage').updateOne(
    {},
    { $set: data },
    { upsert: true }
  );
  
  return NextResponse.json(data);
}
