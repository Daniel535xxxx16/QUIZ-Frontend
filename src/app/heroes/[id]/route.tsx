import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const hero = await prisma.hero.findUnique({
    where: { id: Number(params.id) },
  });
  return NextResponse.json(hero);
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  await prisma.hero.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: 'Deleted' });
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const updated = await prisma.hero.update({
    where: { id: Number(params.id) },
    data: { 
      name: body.name,
      title: body.title,
      race: body.race,
      mana: Number(body.mana),
      level: Number(body.level),
    },
  });
  return NextResponse.json(updated);
}