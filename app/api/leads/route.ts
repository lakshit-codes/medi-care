import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET() {
  const { db } = await connectToDatabase();
  const leads = await db.collection('leads').find({}).sort({ createdAt: -1 }).toArray();
  const normalized = leads.map(l => ({ ...l, id: l._id.toString() }));
  return NextResponse.json(normalized);
}

export async function POST(request: Request) {
  const data = await request.json();
  const { db } = await connectToDatabase();
  const result = await db.collection('leads').insertOne({
    ...data,
    createdAt: new Date().toISOString(),
    status: 'new'
  });
  return NextResponse.json({ ...data, id: result.insertedId.toString() });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.error();
  
  const { db } = await connectToDatabase();
  await db.collection('leads').deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ success: true });
}
