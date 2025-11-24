import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const heroes = await prisma.hero.findMany({
    orderBy: { mana: 'desc' }
  });
  return NextResponse.json(heroes);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newHero = await prisma.hero.create({
    data: {
      name: body.name,
      title: body.title,
      race: body.race,
      mana: Number(body.mana),
      level: Number(body.level),
    },
  });
  return NextResponse.json(newHero);
}