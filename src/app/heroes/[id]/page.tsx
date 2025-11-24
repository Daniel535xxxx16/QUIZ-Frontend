'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function HeroDetail({ params }: { params: { id: string } }) {
  const [hero, setHero] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/heroes/${params.id}`).then((res) => res.json()).then((data) => setHero(data));
  }, [params.id]);

  if (!hero) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5 text-center">
      <div className="card shadow p-5">
        <h1>{hero.name}</h1>
        <h3 className="text-muted">{hero.title}</h3>
        <p className="lead">Race: {hero.race} | Mana: {hero.mana} | Level: {hero.level}</p>
        <Link href="/heroes" className="btn btn-secondary mt-3">Back</Link>
      </div>
    </div>
  );
}