'use client';
import { useEffect, useState } from 'react';

export default function ExploreAPI() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://api.opendota.com/api/heroStats')
      .then((res) => res.json())
      .then((res) => {
        const intHeroes = res.filter((h: any) => h.primary_attr === 'int').slice(0, 6);
        setData(intHeroes);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-primary mb-4">Ancient Legends (OpenDota API)</h2>
      <div className="row">
        {data.map((hero) => (
          <div key={hero.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0">
              
              <div style={{ height: '220px', overflow: 'hidden', backgroundColor: '#222' }}>
                <img 
                  src={`https://cdn.cloudflare.steamstatic.com${hero.img}`} 
                  className="w-100 h-100" 
                  alt={hero.localized_name} 
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                />
              </div>
              {/* --------------------------- */}

              <div className="card-body">
                <h4 className="card-title fw-bold">{hero.localized_name}</h4>
                <p className="text-muted mb-2">Attack Type: {hero.attack_type}</p>
                
                <div className="d-flex gap-2">
                  <span className="badge bg-primary p-2">Int: {hero.base_int}</span>
                  <span className="badge bg-secondary p-2">Mana: {hero.base_mana}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}