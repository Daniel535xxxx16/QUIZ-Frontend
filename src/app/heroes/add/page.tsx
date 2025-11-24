'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddHero() {
  const [form, setForm] = useState({ name: '', title: '', race: 'Human', mana: 200, level: 1 });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/heroes', { method: 'POST', body: JSON.stringify(form) });
    router.push('/heroes');
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <div className="card shadow">
        <div className="card-header bg-primary text-white">Summon New Hero</div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3"><label>Name</label><input className="form-control" required onChange={(e) => setForm({...form, name: e.target.value})} /></div>
            <div className="mb-3"><label>Title</label><input className="form-control" required onChange={(e) => setForm({...form, title: e.target.value})} /></div>
            <div className="mb-3"><label>Race</label>
              <select className="form-select" onChange={(e) => setForm({...form, race: e.target.value})}>
                <option value="Human">Human</option><option value="Orc">Orc</option><option value="Undead">Undead</option><option value="Night Elf">Night Elf</option><option value="Naga">Naga</option>
              </select>
            </div>
            <div className="mb-3"><label>Mana</label><input type="number" className="form-control" onChange={(e) => setForm({...form, mana: parseInt(e.target.value)})} /></div>
            <div className="mb-3"><label>Level</label><input type="number" className="form-control" onChange={(e) => setForm({...form, level: parseInt(e.target.value)})} /></div>
            <button className="btn btn-success w-100">Summon</button>
          </form>
        </div>
      </div>
    </div>
  );
}