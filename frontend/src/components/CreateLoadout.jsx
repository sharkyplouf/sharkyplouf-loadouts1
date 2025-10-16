import React, { useEffect, useState } from 'react'

import { getItems, createLoadout } from '../lib/api'

export default function CreateLoadout(){
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [author, setAuthor] = useState('sharkyplouf')
  const [main, setMain] = useState('')
  const [secondary, setSecondary] = useState('')
  const [tools, setTools] = useState([])
  const [consumables, setConsumables] = useState([])
  const [traits, setTraits] = useState([])
  const [status, setStatus] = useState(null)

  useEffect(()=>{ getItems().then(setItems).catch(()=>setItems([])) }, [])

  const byCat = (cat) => items.filter(i => i.category === cat)

  function toggle(arrSetter, item){
    arrSetter(prev => prev.includes(item) ? prev.filter(x=>x!==item) : [...prev, item])
  }

  async function handleSubmit(e){
    e.preventDefault()
    setStatus('Envoi...')
    try{
      await createLoadout({ name, author, main_weapon: main, secondary_weapon: secondary, tools, consumables, traits })
      setStatus('Loadout envoyé !')
      setName('')
      setMain('')
      setSecondary('')
      setTools([])
      setConsumables([])
      setTraits([])
    }catch(err){
      setStatus('Erreur : ' + (err.message || err))
    }
  }

  return (
    <section style={{background:'#0e1a2a', padding:16, borderRadius:8}}>
      <h2>Créer un loadout</h2>
      <form onSubmit={handleSubmit} style={{marginTop:10}}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Nom du loadout" required style={{width:'100%', padding:8, marginBottom:8}} />
        <input value={author} onChange={e=>setAuthor(e.target.value)} style={{width:'100%', padding:8, marginBottom:8}} />

        <label>Arme principale</label>
        <select value={main} onChange={e=>setMain(e.target.value)} style={{width:'100%', padding:8, marginBottom:8}}>
          <option value="">-- aucune --</option>
          {byCat('weapon').map(it=> <option key={it.id} value={it.name}>{it.name}</option>)}
        </select>

        <label>Arme secondaire</label>
        <select value={secondary} onChange={e=>setSecondary(e.target.value)} style={{width:'100%', padding:8, marginBottom:8}}>
          <option value="">-- aucune --</option>
          {byCat('weapon').map(it=> <option key={it.id} value={it.name}>{it.name}</option>)}
        </select>

        <div style={{marginTop:8}}>
          <div style={{fontSize:14}}>Outils</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:8, marginTop:8}}>
            {byCat('tool').map(it => (
              <button type="button" key={it.id} onClick={()=>toggle(setTools, it.name)} style={{padding:'6px 8px', borderRadius:6, border:'1px solid #2b4258', background:'#072031'}}>{it.name}</button>
            ))}
          </div>
        </div>

        <div style={{marginTop:8}}>
          <div style={{fontSize:14}}>Consommables</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:8, marginTop:8}}>
            {byCat('consumable').map(it => (
              <button type="button" key={it.id} onClick={()=>toggle(setConsumables, it.name)} style={{padding:'6px 8px', borderRadius:6, border:'1px solid #2b4258', background:'#072031'}}>{it.name}</button>
            ))}
          </div>
        </div>

        <div style={{marginTop:8}}>
          <div style={{fontSize:14}}>Traits</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:8, marginTop:8}}>
            {byCat('trait').map(it => (
              <button type="button" key={it.id} onClick={()=>toggle(setTraits, it.name)} style={{padding:'6px 8px', borderRadius:6, border:'1px solid #2b4258', background:'#072031'}}>{it.name}</button>
            ))}
          </div>
        </div>

        <div style={{marginTop:12, display:'flex', alignItems:'center', gap:12}}>
          <button style={{padding:'8px 12px', background:'#1f8fff', color:'#fff', borderRadius:6}}>Soumettre</button>
          <div style={{color:'#9fb0c8'}}>{status}</div>
        </div>
      </form>
    </section>
  )
}
