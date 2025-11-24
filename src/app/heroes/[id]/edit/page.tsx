'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function EditHero({ params }: { params: { id: string } }) {
  const [form, setForm] = useState({ name: '', title: '', race: '', mana: 0, level: 0 });
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/heroes/${params.id}`).then((res) => res.json()).then((data) => setForm(data));
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`/api/heroes/${params.id}`, { method: 'PUT', body: JSON.stringify(form) });
    router.push('/heroes');
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <div className="card border-warning">
        <div className="card-header bg-warning">Edit Hero</div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Field sama persis dengan Add Page, tapi pake value={form.name} dsb */}
            <div className="mb-3"><label>Name</label><input className="form-control" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /></div>
            <div className="mb-3"><label>Title</label><input className="form-control" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} /></div>
            <div className="mb-3"><label>Race</label>
              <select className="form-select" value={form.race} onChange={(e) => setForm({...form, race: e.target.value})}>
                <option value="Human">Human</option><option value="Orc">Orc</option><option value="Undead">Undead</option><option value="Night Elf">Night Elf</option><option value="Naga">Naga</option>
              </select>
            </div>
            <div className="mb-3"><label>Mana</label><input type="number" className="form-control" value={form.mana} onChange={(e) => setForm({...form, mana: parseInt(e.target.value)})} /></div>
            <div className="mb-3"><label>Level</label><input type="number" className="form-control" value={form.level} onChange={(e) => setForm({...form, level: parseInt(e.target.value)})} /></div>
            <button className="btn btn-warning w-100">Update</button>
          </form>
        </div>
      </div>
    </div>
  );
}