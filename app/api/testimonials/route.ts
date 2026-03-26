import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET() {
  const { db } = await connectToDatabase();
  const testimonials = await db.collection('testimonials').find({}).toArray();
  const normalized = testimonials.map(t => ({ ...t, id: t._id.toString() }));
  return NextResponse.json(normalized);
}

export async function POST(request: Request) {
  const data = await request.json();
  const { db } = await connectToDatabase();
  const result = await db.collection('testimonials').insertOne({
    ...data,
    createdAt: new Date().toISOString()
  });
  return NextResponse.json({ ...data, id: result.insertedId.toString() });
}

export async function PUT(request: Request) {
  const data = await request.json();
  const { id, _id, ...updateData } = data;
  const { db } = await connectToDatabase();

  const targetId = id || _id;
  if (!targetId) return NextResponse.error();

  await db.collection('testimonials').updateOne(
    { _id: new ObjectId(targetId) },
    { $set: updateData }
  );
  return NextResponse.json(data);
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.error();
  
  const { db } = await connectToDatabase();
  await db.collection('testimonials').deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ success: true });
}
