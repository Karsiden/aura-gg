import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="orb">✦</div><div><b>AURA GG</b><small>CONTROL CENTER</small></div></div>
      <div className="workspace">WORKSPACE <span>DEMO</span></div>
      <nav><a className="active">▣ &nbsp; Bandeja de entrada</a><a>♙ &nbsp; Contactos</a><a>◷ &nbsp; Actividad</a><a>▤ &nbsp; Campañas</a><a>⚙ &nbsp; Configuración</a></nav>
      <div className="profile"><div className="avatar">AG</div><div><b>Administrador</b><small>Cuenta de demostración</small></div><span>•••</span></div>
    </aside>
    <section className="content">
      <header><div><small>OPERACIONES / CRM</small><h1>Bandeja de entrada</h1><p>Centralizá las conversaciones de tus clientes.</p></div><button>＋ Nueva conversación</button></header>
      <div className="stats"><article><small>CONVERSACIONES ABIERTAS</small><strong>12</strong><em>En atención</em></article><article><small>PENDIENTES</small><strong>05</strong><em>Esperando respuesta</em></article><article><small>RESUELTAS HOY</small><strong>28</strong><em>Actividad diaria</em></article></div>
      <div className="inbox"><section className="list"><div className="listhead"><b>Conversaciones</b><span>⌕</span></div><div className="filters"><b>Todas</b><span>Sin asignar</span><span>Mías</span></div>
        <div className="thread selected"><div className="avatar blue">LM</div><div className="threadbody"><b>Lucía Martínez</b><small>Hola, quería consultar...</small></div><time>10:42</time></div>
        <div className="thread"><div className="avatar gold">CR</div><div className="threadbody"><b>Carlos R.</b><small>Muchas gracias por la ayuda.</small></div><time>10:18</time></div>
        <div className="thread"><div className="avatar violet">MP</div><div className="threadbody"><b>María P.</b><small>¿Me pueden ayudar con mi cuenta?</small></div><time>09:56</time></div>
      </section><section className="conversation"><div className="convhead"><div className="avatar blue">LM</div><div><b>Lucía Martínez</b><small>Cliente · conversación de demostración</small></div><span className="status">● Abierta</span></div><div className="messages"><div className="date">HOY</div><div className="bubble incoming">¡Hola! Quería consultar sobre mi cuenta.<small>10:40</small></div><div className="bubble outgoing">¡Hola, Lucía! Bienvenida a Aura GG. ¿En qué podemos ayudarte?<small>10:42 · Entregado</small></div><div className="hint">Esta conversación contiene mensajes ficticios para mostrar la interfaz.</div></div><div className="composer"><input placeholder="Escribí un mensaje..." disabled/><button disabled>Enviar ↑</button></div></section></div>
      <footer>AURA GG · MVP 0.1 · INTERFAZ DE DEMOSTRACIÓN</footer>
    </section>
  </main>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
