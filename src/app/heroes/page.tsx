'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

type Hero = {
  id: number; name: string; title: string; race: string; mana: number; level: number;
};

export default function HeroList() {
  const [heroes, setHeroes] = useState<Hero[]>([]);

  useEffect(() => {
    fetch('/api/heroes').then((res) => res.json()).then((data) => setHeroes(data));
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Banish this hero?')) {
      await fetch(`/api/heroes/${id}`, { method: 'DELETE' });
      setHeroes(heroes.filter((h) => h.id !== id));
    }
  };

  const getRaceColor = (race: string) => {
    if (race === 'Human') return 'primary';
    if (race === 'Orc') return 'danger';
    if (race === 'Undead') return 'dark';
    if (race === 'Night Elf') return 'success';
    if (race === 'Naga') return 'info';
    return 'secondary';
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-4">
        <h2>Recruited Heroes</h2>
        <Link href="/heroes/add" className="btn btn-primary">+ Summon Hero</Link>
      </div>
      <div className="row">
        {heroes.map((hero) => (
          <div key={hero.id} className="col-md-4 mb-3">
            <div className={`card h-100 border-${getRaceColor(hero.race)}`}>
              <div className={`card-header text-white bg-${getRaceColor(hero.race)} d-flex justify-content-between`}>
                <span>{hero.race}</span>
                <span className="badge bg-light text-dark">Lvl {hero.level}</span>
              </div>
              <div className="card-body">
                <h5 className="card-title">{hero.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{hero.title}</h6>
                <p className="card-text mt-3">Mana: {hero.mana}</p>
                <div className="btn-group w-100">
                  <Link href={`/heroes/${hero.id}`} className="btn btn-outline-primary">Detail</Link>
                  <Link href={`/heroes/${hero.id}/edit`} className="btn btn-outline-warning">Edit</Link>
                  <button onClick={() => handleDelete(hero.id)} className="btn btn-outline-danger">Del</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}