import React, { useEffect, useState } from 'react'
import { getLoadouts } from '../lib/api'

export default function Gallery(){
  const [loadouts, setLoadouts] = useState([])
  useEffect(()=>{ getLoadouts().then(setLoadouts).catch(()=>setLoadouts([])) }, [])

  return (
    <section style={{background:'#0e1a2a', padding:16, borderRadius:8}}>
      <h2>Galerie</h2>
      <div style={{marginTop:10, display:'grid', gap:10}}>
        {loadouts.length === 0 && <div style={{color:'#9fb0c8'}}>Aucun loadout pour l'instant.</div>}
        {loadouts.map(l => (
          <div key={l.id} style={{padding:10, borderRadius:6, border:'1px solid #163145'}}>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <div>
                <div style={{fontWeight:600}}>{l.name}</div>
                <div style={{fontSize:12, color:'#9fb0c8'}}>par {l.author} • {new Date(l.created_at).toLocaleString()}</div>
              </div>
            </div>
            <div style={{marginTop:8, fontSize:13}}>
              <div>Arme principale: {l.main_weapon || '-'}</div>
              <div>Arme secondaire: {l.secondary_weapon || '-'}</div>
              <div>Outils: {(l.tools||[]).join(', ')}</div>
              <div>Consommables: {(l.consumables||[]).join(', ')}</div>
              <div>Traits: {(l.traits||[]).join(', ')}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
