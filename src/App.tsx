import { useEffect, useRef } from 'react';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((e) => {
      e.forEach((x) => {
        if (x.isIntersecting) x.target.classList.add('vis');
      });
    }, { threshold: .08 });
    
    if (containerRef.current) {
      containerRef.current.querySelectorAll('.s,.concl,.sources,.footer').forEach(t => io.observe(t));
    }
    
    return () => io.disconnect();
  }, []);

  const EXACT_HTML = `
<div class="doc">
<div class="top-band"></div>

<!-- ═══ HERO ═══ -->
<div class="hero">
  <div class="hero-grid">
    <div>
      <img src="/domi.jpeg" alt="Domino's Pizza" style="height: 64px; margin-bottom: 32px; border-radius: 8px;" />
      <div class="hero-tag">Caso de Estudio · Operaciones &amp; Transformacion Digital</div>
      <h1>Domino's Pizza:<br>De Pizzeria a<br><em>Empresa Tecnologica</em></h1>
      <p style="height:14px"></p>
      <p class="hero-sub">Como una cadena de entregas rediseno su arquitectura operativa, tecnologica y cultural para liderar la innovacion digital en la industria de alimentos.</p>
    </div>
    <div>
      <div class="kpi-box">
        <div class="kpi"><div class="kpi-n">19<b>K+</b></div><div class="kpi-l">Tiendas globales</div></div>
        <div class="kpi"><div class="kpi-n"><b>+</b>450<b>%</b></div><div class="kpi-l">Crecimiento accionario 2015–20</div></div>
        <div class="kpi"><div class="kpi-n"><b>$</b>13<b>B</b></div><div class="kpi-l">Cap. de mercado 2023</div></div>
        <div class="kpi"><div class="kpi-n">65<b>%</b></div><div class="kpi-l">Ventas digitales</div></div>
      </div>
      <p class="src-note">Domino's 2022 Annual Report · Google Finance · WDI Publishing</p>
    </div>
  </div>
</div>
<div class="rule"></div>

<!-- ═══ 01 CONTEXTO ═══ -->
<div class="s s-alt">
  <div class="sh">
    <div class="eyebrow er">01 — Contexto Estrategico</div>
    <div class="s-title">Una industria de $45.5B donde<br>la logistica decide al ganador</div>
    <p class="s-lead">El mercado pizzero opera bajo logica de commodity: producto estandarizado y demanda inelastica. La unica palanca de diferenciacion sostenible es la excelencia operativa.</p>
  </div>

  <div class="g4" style="margin-bottom:32px">
    <div class="stat-cell"><div class="st-n r">$45.5B</div><div class="st-l">Mercado pizzero EE.UU. (2021)</div><div class="st-s">Statista, 2023</div></div>
    <div class="stat-cell"><div class="st-n">60%</div><div class="st-l">Cuota de grandes cadenas vs. 40% local</div><div class="st-s">WDI Publishing, 2024</div></div>
    <div class="stat-cell"><div class="st-n">+90</div><div class="st-l">Paises con operaciones activas</div><div class="st-s">Annual Report, 2022</div></div>
    <div class="stat-cell"><div class="st-n">17</div><div class="st-l">Plantas de manufactura de masa en EE.UU.</div><div class="st-s">WDI Case, 2024</div></div>
  </div>

  <div class="gcol">
    <div>
      <div class="eyebrow" style="margin-bottom:18px">Evolucion historica</div>
      <div class="tl">
        <div class="tl-item">
          <div class="tl-dot r"></div>
          <div class="tl-yr r">1960</div>
          <div class="tl-h">Fundacion con $900 USD</div>
          <div class="tl-p">Tom Monaghan adquiere "DomiNick's" en Michigan con capital minimo.</div>
        </div>
        <div class="tl-item">
          <div class="tl-dot"></div>
          <div class="tl-yr">1973</div>
          <div class="tl-h">La promesa de 30 minutos</div>
          <div class="tl-p">Primera propuesta de valor diferenciada: entrega garantizada o descuento.</div>
        </div>
        <div class="tl-item">
          <div class="tl-dot"></div>
          <div class="tl-yr">1983</div>
          <div class="tl-h">Internacionalizacion</div>
          <div class="tl-p">Canada primero; para 1989, 5,300 tiendas en 5 continentes.</div>
        </div>
        <div class="tl-item">
          <div class="tl-dot r"></div>
          <div class="tl-yr r">2009</div>
          <div class="tl-h">Crisis como catalizador</div>
          <div class="tl-p">Video viral hunde el precio accionario 50%. Respuesta: reformulacion radical de producto, tecnologia y cultura.</div>
        </div>
        <div class="tl-item">
          <div class="tl-dot"></div>
          <div class="tl-yr">2014–2023</div>
          <div class="tl-h">Empresa tecnologica</div>
          <div class="tl-p">AnyWare, IA, robots autonomos. Precio accionario alcanza $545 en 2020.</div>
        </div>
      </div>
    </div>
    <div>
      <div class="mbox">
        <div class="mb-t">Crecimiento accionario 2017–2020</div>
        <div class="mb-row"><div class="mb-lbl">Domino's DPZ</div><div class="mb-track"><div class="mb-bar" style="width:100%;background:var(--red)"></div></div><div class="mb-val">+99.1%</div></div>
        <div class="mb-row"><div class="mb-lbl">YUM Brands</div><div class="mb-track"><div class="mb-bar" style="width:21%;background:rgba(100,180,220,0.5)"></div></div><div class="mb-val">+21%</div></div>
        <div class="mb-row"><div class="mb-lbl">Papa John's</div><div class="mb-track"><div class="mb-bar" style="width:21%;background:rgba(100,180,220,0.32)"></div></div><div class="mb-val">+21%</div></div>
        <div class="div-line"></div>
        <div class="mb-t">Ingresos 2022 por segmento (USD M)</div>
        <div class="mb-row"><div class="mb-lbl">Supply Chain</div><div class="mb-track"><div class="mb-bar" style="width:100%;background:var(--red)"></div></div><div class="mb-val">$2,754</div></div>
        <div class="mb-row"><div class="mb-lbl">Franquicias US</div><div class="mb-track"><div class="mb-bar" style="width:20%;background:rgba(100,180,220,0.5)"></div></div><div class="mb-val">$556</div></div>
        <div class="mb-row"><div class="mb-lbl">Tiendas propias</div><div class="mb-track"><div class="mb-bar" style="width:16%;background:rgba(100,180,220,0.4)"></div></div><div class="mb-val">$445</div></div>
        <div class="mb-row"><div class="mb-lbl">Internacional</div><div class="mb-track"><div class="mb-bar" style="width:11%;background:rgba(100,180,220,0.3)"></div></div><div class="mb-val">$295</div></div>
        <div class="mb-note">Supply Chain = 60.7% de ingresos totales. Evidencia de integracion vertical como ventaja estructural.</div>
      </div>
    </div>
  </div>
</div>
<div class="rule"></div>

<!-- ═══ 02 DESAFIOS ═══ -->
<div class="s">
  <div class="sh">
    <div class="eyebrow">02 — Desafios Operativos</div>
    <div class="s-title">Cuatro tensiones estructurales</div>
    <p class="s-lead">Gestionar estas tensiones contradictorias — no eliminarlas — es la fuente real de ventaja competitiva sostenida.</p>
  </div>
  <div class="g2">
    <div class="ch-card">
      <div class="ch-ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 4"/></svg></div>
      <div class="ch-t">Velocidad vs. Calidad</div>
      <p class="ch-p">Los consumidores exigen entregas en menos de 30 minutos sin concesiones en temperatura ni sabor. Domino's resolvio esta tension con estandarizacion de procesos, no con compromiso entre los dos atributos.</p>
      <span class="ch-tag tb">Trade-off central</span>
    </div>
    <div class="ch-card">
      <div class="ch-ico"><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
      <div class="ch-t">Alta Rotacion de Personal</div>
      <p class="ch-p">El perfil de empleados jovenes genera rotacion estructuralmente alta. La respuesta: tecnologia que hace el proceso mas sencillo que el operador que lo ejecuta.</p>
      <span class="ch-tag tr">Riesgo operativo</span>
    </div>
    <div class="ch-card">
      <div class="ch-ico"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
      <div class="ch-t">Complejidad de Supply Chain</div>
      <p class="ch-p">Ingredientes perecederos exigen coordinacion milimetrica entre miles de tiendas. 17 plantas propias de manufactura convirtieron la cadena de suministro en ventaja competitiva.</p>
      <span class="ch-tag tm">Integracion vertical</span>
    </div>
    <div class="ch-card">
      <div class="ch-ico"><svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div>
      <div class="ch-t">Presion Competitiva Multidimensional</div>
      <p class="ch-p">UberEats y DoorDash amenazaron con capturar los datos del cliente. Domino's rechazo estos agregadores para mantener canal directo y propiedad de la relacion con el consumidor.</p>
      <span class="ch-tag to">Decision estrategica</span>
    </div>
  </div>
</div>
<div class="rule"></div>

<!-- ═══ 03 FACTORES DE EXITO ═══ -->
<div class="s s-alt">
  <div class="sh">
    <div class="eyebrow">03 — Factores Criticos de Exito</div>
    <div class="s-title">Tres palancas de ventaja competitiva</div>
    <p class="s-lead">Velocidad operativa, transparencia tecnologica y aprendizaje continuo se refuerzan mutuamente.</p>
  </div>
  <div style="display:grid;gap:14px">
    <div class="sf-item">
      <div class="sf-n">01</div>
      <div>
        <div class="sf-t">Velocidad de Entrega como Arquitectura de Procesos</div>
        <p class="sf-p">El horno de banda opera exactamente 6 minutos independientemente del operador. La zona de entrega no tiene area de espera por diseno — forzando atencion continua. La metrica OTD es visible para clientes, gerentes y sede central en tiempo real.</p>
      </div>
      <div class="sf-metric"><div class="sf-pct">6 min</div><div class="sf-pct-l">Horno estandar</div></div>
    </div>
    <div class="sf-item">
      <div class="sf-n">02</div>
      <div>
        <div class="sf-t">Pizza Tracker: Gestion Emocional del Cliente</div>
        <p class="sf-p">La satisfaccion cae a su punto mas bajo durante la espera. El Pizza Tracker interviene con visibilidad granular — nombre del preparador incluido — convirtiendo incertidumbre en anticipacion. Resultado: mayor satisfaccion incluso con tiempos de entrega identicos.</p>
      </div>
      <div class="sf-metric"><div class="sf-pct" style="color:var(--red)">+NPS</div><div class="sf-pct-l">Satisfaccion</div></div>
    </div>
    <div class="sf-item">
      <div class="sf-n">03</div>
      <div>
        <div class="sf-t">Ciclo Rapido de Retroalimentacion</div>
        <p class="sf-p">El feedback llega al gerente en segundos. La crisis de YouTube 2009 — respondida con reformulacion completa y admision publica de errores ("Pizza Turnaround") — es el modelo que Harvard enseña para gestion de crisis de reputacion.</p>
      </div>
      <div class="sf-metric"><div class="sf-pct" style="font-size:20px">Seg.</div><div class="sf-pct-l">Respuesta</div></div>
    </div>
  </div>
</div>
<div class="rule"></div>

<!-- ═══ 04 TECNOLOGIA ═══ -->
<div class="s s-dark">
  <div class="tech-header">
    <div>
      <div class="eyebrow ew">04 — Ecosistema Tecnologico</div>
      <div class="s-title stw">Tecnologia como diferenciador,<br>no como soporte</div>
      <p class="slw" style="margin-top:6px">Domino's internalizó su desarrollo de software rechazando soluciones de terceros — resultando en propiedad total de los datos del cliente y capacidad de innovar sin dependencia externa.</p>
    </div>
    <div style="min-width:220px">
      <div class="big-kpi accent"><div class="bkn">65<b>%</b></div><div class="bkl">Ventas EE.UU. por canales digitales propios</div></div>
      <div class="big-kpi"><div class="bkn">90<b>%</b></div><div class="bkl">Franquicias con plataforma integrada (2022)</div></div>
    </div>
  </div>

  <div class="g3">
    <div class="tc">
      <div class="tc-ico"><svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
      <div class="tc-t">Sistema PULSE</div>
      <p class="tc-p">Plataforma propietaria que centraliza pedidos, inventarios y KPIs en tiempo real. Desarrollada internamente ante las limitaciones del software de terceros.</p>
      <span class="tc-badge b">Infraestructura core</span>
    </div>
    <div class="tc">
      <div class="tc-ico"><svg viewBox="0 0 24 24"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/></svg></div>
      <div class="tc-t">Pizza Tracker</div>
      <p class="tc-p">Visibilidad granular del pedido: preparacion, horneado, calidad y despacho. Nombre del operador incluido. Reduce ansiedad y aumenta NPS.</p>
      <span class="tc-badge">Customer facing</span>
    </div>
    <div class="tc">
      <div class="tc-ico"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></div>
      <div class="tc-t">DOM Pizza Checker (IA)</div>
      <p class="tc-p">Vision por computadora que verifica toppings, distribucion y temperatura. Resuelve el reclamo historico mas frecuente del cliente.</p>
      <span class="tc-badge">IA aplicada</span>
    </div>
    <div class="tc">
      <div class="tc-ico"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
      <div class="tc-t">AnyWare Platform</div>
      <p class="tc-p">Pedidos desde smartwatches, CarPlay, Alexa, Siri, Samsung TV y 15+ plataformas. Omnicanalidad como reduccion de friccion en el journey.</p>
      <span class="tc-badge b">Omnicanalidad</span>
    </div>
    <div class="tc">
      <div class="tc-ico"><svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>
      <div class="tc-t">Entrega Autonoma</div>
      <p class="tc-p">Robot Nuro R2 en Houston (2021), piloto Ford en Miami (2017), drones en Auckland, NZ (2016). Exploracion del ultimo kilometro.</p>
      <span class="tc-badge">Vanguardia</span>
    </div>
    <div class="tc">
      <div class="tc-ico"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
      <div class="tc-t">Innovation Garage</div>
      <p class="tc-p">Centro I+D en Ann Arbor con Pizza Theater y estaciones Alexa, Google Home y Samsung TV. Directivos visitan Silicon Valley anualmente.</p>
      <span class="tc-badge b">I+D institucional</span>
    </div>
  </div>

  <div class="arch">
    <div class="arch-title">Arquitectura tecnica — Flujo de datos e integracion de sistemas</div>
    <div class="arch-flow">
      <div class="arch-node"><div class="an-t">Clientes</div><div class="an-s">15+ canales</div></div>
      <div class="arch-arr">&#8594;</div>
      <div class="arch-node c"><div class="an-t">PULSE</div><div class="an-s">Core operativo</div></div>
      <div class="arch-arr">&#8594;</div>
      <div class="arch-node"><div class="an-t">Tiendas</div><div class="an-s">Actualizacion live</div></div>
      <div class="arch-arr">&#8594;</div>
      <div class="arch-node"><div class="an-t">Leaderboard</div><div class="an-s">KPIs real-time</div></div>
      <div class="arch-arr">&#8594;</div>
      <div class="arch-node"><div class="an-t">Pizza Tracker</div><div class="an-s">Feedback cliente</div></div>
    </div>
  </div>
</div>
<div class="rule"></div>

<!-- ═══ 05 CULTURA ═══ -->
<div class="s s-alt">
  <div class="sh">
    <div class="eyebrow">05 — Cultura Organizacional</div>
    <div class="s-title">La arquitectura social: tan critica<br>como la tecnologica</div>
    <p class="s-lead">La tecnologia crea transparencia; la cultura determina si esa transparencia genera confianza o resistencia.</p>
  </div>

  <div class="cult-hero">
    <div>
      <div style="font-size:8.5px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.38);margin-bottom:8px;font-family:var(--fm)">Hito critico — 2009</div>
      <div class="cc-title">"Pizza Turnaround": admision publica como estrategia de reconstruccion</div>
      <p class="cc-body">Cuando encuestas revelaron que los clientes calificaban la pizza de Domino's como la peor de las grandes cadenas, el CEO Patrick Doyle tomo una decision contraintuitiva: hacerlo publico. La campana mostro empleados reales leyendo criticas en camara, seguidos de reformulacion completa. Esta honestidad radical reconstruyo la confianza mas rapido que cualquier respuesta defensiva.</p>
    </div>
    <div>
      <div class="csb-n">-50%</div>
      <div class="csb-l">Caida accionaria Q1 2009</div>
      <div class="csb-s">Recuperado en 18 meses. El precio paso de $9 a $545 en 2020.</div>
    </div>
  </div>

  <div class="g2">
    <div class="cc-card">
      <div class="cc-eyebrow">Transparencia operativa</div>
      <div class="cc-card-t">El Leaderboard: competencia como motor de eficiencia</div>
      <p class="cc-card-p">KPIs visibles para todos los niveles simultaneamente. La competencia entre tiendas resulto mas efectiva que cualquier incentivo tradicional — managers llamaban a vecinos para presumir su ranking.</p>
    </div>
    <div class="cc-card">
      <div class="cc-eyebrow">Empoderamiento organizacional</div>
      <div class="cc-card-t">Think Oven y e-Learning: innovacion desde la base</div>
      <p class="cc-card-p">La app "Think Oven" genero 10,000 ideas en 90 dias. El portal de e-learning institucionalizó el aprendizaje peer-to-peer en todos los niveles jerarquicos.</p>
    </div>
  </div>
</div>
<div class="rule"></div>

<!-- ═══ CONCLUSION ═══ -->
<div class="concl">
  <div>
    <div class="eyebrow ew" style="margin-bottom:20px">Sintesis estrategica</div>
    <p class="concl-q">"Domino's no compite en la industria de la pizza. Compite en la industria de la experiencia del cliente digital, con pizza como producto y logistica como tecnologia central."</p>
    <p class="concl-a">Basado en WDI Publishing Case W77C83, Domino's 2022 Annual Report y fuentes secundarias</p>
    <div class="concl-pills">
      <div class="cp"><div class="cp-n" style="color:var(--red)">3</div><div class="cp-l">Pilares de transformacion</div></div>
      <div class="cp"><div class="cp-n">63</div><div class="cp-l">Anos de evolucion</div></div>
      <div class="cp"><div class="cp-n" style="color:rgba(100,185,230,.9)">1</div><div class="cp-l">Vision cohesiva</div></div>
    </div>
  </div>
  <div class="pillar-box">
    <div class="pillar-title">Los tres pilares</div>
    <div class="pillar">
      <div class="pillar-bar" style="background:var(--red)"></div>
      <div><div class="pillar-name">Excelencia Operativa</div><div class="pillar-sub">Image 2000, OTD, supply chain integrada</div></div>
    </div>
    <div class="pillar">
      <div class="pillar-bar" style="background:var(--blue-light)"></div>
      <div><div class="pillar-name">Ecosistema Digital Propio</div><div class="pillar-sub">PULSE, Pizza Tracker, AnyWare, IA</div></div>
    </div>
    <div class="pillar">
      <div class="pillar-bar" style="background:rgba(255,255,255,0.28)"></div>
      <div><div class="pillar-name">Cultura de Transparencia</div><div class="pillar-sub">Leaderboard, Think Oven, feedback loop</div></div>
    </div>
  </div>
</div>

<!-- SOURCES -->
<div class="sources">
  <div class="src-t">Referencias</div>
  <div class="src-l">
    [1] Krishnan, M.S. (2024). Domino's Pizza: Digital Transformation. WDI Publishing, Case W77C83, U. of Michigan. &nbsp;
    [2] Domino's Pizza 2022 Annual Report. ir.dominos.com &nbsp;
    [3] Henderson, B. (2020). Fortune. &nbsp;
    [4] Roach, J. (2021). Digital Trends. &nbsp;
    [5] Google Finance — DPZ:NYSE. &nbsp;
    [6] Statista (2023). Leading pizza chains US by sales.
  </div>
</div>

<!-- FOOTER -->
<div class="footer">
  <div class="footer-brand"><span class="r">Domino's</span> <span class="b">Pizza</span> — Caso de Estudio Estrategico</div>
  <div class="footer-meta">Estrategia de Operaciones — IN5009 | UTEC 2026-1<br>Grupo 11 | Prof. Jose Gaspar de la Puente Maldonado</div>
</div>
<div class="bottom-band"></div>
</div>
  `;

  return (
    <div style={{ display: 'contents' }} ref={containerRef} dangerouslySetInnerHTML={{ __html: EXACT_HTML }} />
  );
}
