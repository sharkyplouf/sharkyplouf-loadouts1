import React from 'react'
import CreateLoadout from './components/CreateLoadout'
import Gallery from './components/Gallery'

export default function App(){
  return (
    <div style={{fontFamily:'Arial, sans-serif', background:'#081220', color:'#e6eef8', minHeight:'100vh', padding:20}}>
      <header style={{maxWidth:900, margin:'0 auto 20px'}}>
        <h1 style={{fontSize:32, margin:0}}>L'arsenal de Sharkyplouf</h1>
        <p style={{color:'#b8c7d9'}}>Créez et partagez des loadouts pour Hunt: Showdown — tout est en français.</p>
      </header>

      <main style={{maxWidth:900, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
        <CreateLoadout />
        <Gallery />
      </main>

      <footer style={{maxWidth:900, margin:'40px auto 0', color:'#9fb0c8'}}>Soumis à : <strong>sharkyplouf</strong></footer>
    </div>
  )
}
