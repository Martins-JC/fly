"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu, ShieldCheck, Ticket, X, Instagram, Phone } from "lucide-react";

const ticketUrl = "https://flypark.tikt.com.br/compra_ingresso_online_new/?filial=001";
const whatsapp = "https://wa.me/5566996779080";
const attractionImages = [
  "https://static.wixstatic.com/media/289a23_584d0dfc73534ad8b18fd45b06a47ed0~mv2.jpg",
  "https://static.wixstatic.com/media/289a23_a0532a9af3bf4014b7c65ddcf5f724e6~mv2.jpg",
  "https://static.wixstatic.com/media/289a23_505c89ab32c34629b5277e536e3d7cd9~mv2.jpg",
  "https://static.wixstatic.com/media/289a23_51a371a6be5740ed81ec2f3bdc951745~mv2.jpg",
  "https://static.wixstatic.com/media/289a23_a9a69deb92674d3c93ec60406b003476~mv2.jpg",
  "https://static.wixstatic.com/media/289a23_cbf891d3f3394cb0b8fa3f0909f8d3f4~mv2.jpg",
  "https://static.wixstatic.com/media/289a23_0770e4a560e94c17a5f6147d4eb30251~mv2.jpg",
];
const attractions = [
  "COLLIDE", "ASSAMBLE", "MAP", "BLACK HOLE",
  "METEOR SHOWER", "STARS PATH", "SPHERE", "FOCUS",
].map((name, index) => ({ name, image: attractionImages[index % attractionImages.length], number: String(index + 1).padStart(2, "0") }));

const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } } };

export default function Home() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const reveal = reduce ? {} : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: .15 }, variants: fade };
  const links = [["O parque","#parque"],["Atrações","#atracoes"],["Ingressos","#ingressos"],["Festas e grupos","#experiencias"],["Onde estamos","#localizacao"]];
  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="Fly Park início"><span className="brand-mark">F</span><span>FLY<span className="brand-light">PARK</span><small>INDOOR EXPERIENCE</small></span></a>
        <nav className="desktop-nav">{links.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
        <a className="nav-cta" href={ticketUrl} target="_blank" rel="noreferrer">Comprar ingresso <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Fechar menu":"Abrir menu"}>{open?<X/>:<Menu/>}</button>
      </header>
      {open && <nav className="mobile-nav">{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a href={ticketUrl}>Comprar ingresso ↗</a></nav>}

      <section className="hero">
        <div className="hero-grid"/>
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="hero-copy">
          <motion.div {...(reduce?{}:{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.7}})} className="eyebrow"><span/> SORRISO • MATO GROSSO <span className="eyebrow-line"/></motion.div>
          <motion.h1 {...(reduce?{}:{initial:{opacity:0,y:35},animate:{opacity:1,y:0},transition:{duration:.85,delay:.12}})}>A DIVERSÃO<br/>GANHA <em>ASAS.</em></motion.h1>
          <motion.p {...(reduce?{}:{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.7,delay:.28}})}>Um lugar para sair da rotina, desafiar seus limites e transformar qualquer dia em uma grande aventura.</motion.p>
          <motion.div className="hero-actions" {...(reduce?{}:{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.7,delay:.4}})}>
            <a className="button button-yellow" href={ticketUrl} target="_blank" rel="noreferrer"><Ticket size={18}/> GARANTA SEU INGRESSO <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#atracoes">EXPLORAR O PARQUE <ArrowDown size={16}/></a>
          </motion.div>
          <div className="hero-meta"><span><MapPin size={15}/> Sorriso, MT</span><span><Clock3 size={15}/> Sessões de 55 minutos*</span></div>
        </div>
        <div className="hero-art" aria-label="Composição gráfica abstrata inspirada em movimento e salto">
          <div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-ring ring-c"/>
          <div className="art-slab"><span>MOVE</span><strong>YOUR<br/>WORLD</strong><i>F / P</i></div>
          <div className="art-sticker">LET’S<br/>FLY!<b>✳</b></div>
          <div className="art-index">01 — EXPERIENCE THE EXTRAORDINARY</div>
        </div>
        <a className="scroll-cue" href="#parque"><span/> ROLE PARA DESCOBRIR</a>
        <div className="hero-bottom">ENERGY IN EVERY JUMP <b>✳</b> GOOD VIBES ONLY <b>✳</b> MAKE IT FLY</div>
      </section>

      <section className="intro section-pad" id="parque">
        <motion.div {...reveal} className="section-kicker">01 / SOBRE O FLY PARK</motion.div>
        <motion.div {...reveal} className="intro-layout">
          <h2>MAIS QUE UM<br/><span>PARQUE.</span><br/>UM NOVO JEITO<br/>DE SE DIVERTIR.</h2>
          <div className="intro-text"><p className="big-copy">Desacelere a rotina. Acelere a diversão.</p><p>O Fly Park Indoor é um espaço de entretenimento em Sorriso, pensado para quem gosta de movimento, desafios e bons momentos. Reúna a galera, venha com a família e descubra novas formas de brincar.</p><a className="text-link" href="#atracoes">CONHEÇA AS ATRAÇÕES <ArrowRight size={17}/></a></div>
        </motion.div>
        <div className="stats-row"><div><strong>08</strong><span>ESTAÇÕES LISTADAS</span></div><div><strong>55<span>MIN</span></strong><span>DURAÇÃO DA SESSÃO*</span></div><div><strong>∞</strong><span>HISTÓRIAS PRA CONTAR</span></div></div>
      </section>

      <section className="attractions section-pad" id="atracoes">
        <div className="section-heading"><div><div className="section-kicker">02 / CONHEÇA AS ESTAÇÕES</div><h2>UM PARQUE.<br/><span>OITO ESTAÇÕES.</span><br/>MUITAS FORMAS<br/>DE SE DIVERTIR.</h2></div><p>Explore as estações do Fly Park Indoor. Cada uma faz parte de uma experiência pensada para colocar a diversão em movimento.</p></div>
        <div className="attraction-grid">{attractions.map((item,index)=><motion.article key={item.name} className="attraction-card" initial={reduce?false:{opacity:0,y:55,scale:.96}} whileInView={reduce?{}:{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.18}} transition={{duration:.7,delay:(index%4)*.09,ease:[.22,1,.36,1]}} whileHover={reduce?{}:{y:-12}}><div className="station-photo" style={{backgroundImage:`linear-gradient(180deg,rgba(0,0,0,.02) 30%,rgba(0,0,0,.78) 100%),url("${item.image}")`}}/><div className="station-top"><span>{item.number} / 08</span><span>FLY PARK INDOOR</span></div><div className="station-bottom"><span className="station-index">ESTAÇÃO {item.number}</span><h3>{item.name}</h3><span className="station-arrow"><ArrowUpRight size={22}/></span></div><div className="station-accent"/></motion.article>)}</div>
        <p className="disclaimer">Imagens ilustrativas das estações publicadas nos canais oficiais do Fly Park. Consulte a equipe para informações sobre funcionamento e condições de acesso.</p>
      </section>

      <section className="ticket-section section-pad" id="ingressos">
        <div className="ticket-shape">FLY<br/>MORE</div>
        <div className="ticket-content"><div className="section-kicker">03 / SEU PRÓXIMO ROLÊ COMEÇA AQUI</div><h2>O MELHOR<br/>PLANO É <em>VIR.</em></h2><p>Consulte os valores, horários disponíveis e condições diretamente no sistema oficial de ingressos.</p><a className="button button-dark" href={ticketUrl} target="_blank" rel="noreferrer"><Ticket size={18}/> VER INGRESSOS E DISPONIBILIDADE <ArrowUpRight size={17}/></a><small>Valores e disponibilidade sujeitos a alteração. A confirmação ocorre no sistema oficial.</small></div>
      </section>

      <section className="experiences section-pad" id="experiencias">
        <div className="section-kicker">04 / MOMENTOS QUE VIRAM MEMÓRIA</div><div className="experience-layout"><h2>CELEBRE<br/>DO SEU <span>JEITO.</span></h2><div><p className="big-copy">Tem motivo melhor para reunir todo mundo?</p><p>Quer organizar uma comemoração, uma visita em grupo ou entender as possibilidades para eventos? Fale diretamente com a equipe do Fly Park para consultar formatos, disponibilidade e condições.</p><a className="button button-yellow" href={whatsapp} target="_blank" rel="noreferrer">CONVERSAR COM A EQUIPE <ArrowUpRight size={17}/></a></div></div>
        <div className="experience-tags"><span>ANIVERSÁRIOS</span><span>ESCOLAS E GRUPOS</span><span>EVENTOS</span><span>MEMÓRIAS INCRÍVEIS</span></div>
      </section>

      <section className="safety section-pad"><div className="safety-icon"><ShieldCheck size={42}/></div><div><div className="section-kicker">05 / DIVERSÃO COM RESPONSABILIDADE</div><h2>CURTA CADA<br/><span>MOMENTO.</span></h2><p>Para uma experiência tranquila, siga as orientações da equipe, respeite as regras de cada estação e confira as condições de participação antes de começar.</p></div><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">TIRE SUAS DÚVIDAS <ArrowUpRight size={17}/></a></section>

      <section className="location section-pad" id="localizacao"><div><div className="section-kicker">06 / VEM PRO FLY</div><h2>SEU PRÓXIMO<br/>DESTINO É <span>AQUI.</span></h2><div className="location-details"><p><MapPin/> Av. Noêmia Tonello Dalmolin, 4296<br/>Vila Rica, Sorriso – MT, 78891-310</p><p><Clock3/> Terça a quinta: 15h às 21h<br/>Sexta e sábado: 15h às 22h<br/>Domingo: 15h às 20h<br/><small>Segundas-feiras: fechado, exceto feriados.</small></p><p><Phone/> (66) 99677-9080</p></div><div className="location-actions"><a className="button button-yellow" href="https://www.google.com/maps/search/?api=1&query=Av.+Noêmia+Tonello+Dalmolin%2C+4296%2C+Sorriso+MT" target="_blank" rel="noreferrer">COMO CHEGAR <ArrowUpRight size={17}/></a><a className="button button-ghost" href={whatsapp} target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={17}/></a></div></div><div className="map-panel"><iframe title="Mapa de localização do Fly Park Indoor" src="https://www.google.com/maps?q=Av.+No%C3%AAmia+Tonello+Dalmolin,+4296,+Vila+Rica,+Sorriso,+MT&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="map-open" href="https://www.google.com/maps/search/?api=1&query=Av.+No%C3%AAmia+Tonello+Dalmolin%2C+4296%2C+Sorriso%2C+MT" target="_blank" rel="noreferrer">ABRIR NO GOOGLE MAPS <ArrowUpRight size={15}/></a></div></section>

      <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#"><span className="brand-mark">F</span><span>FLY<span className="brand-light">PARK</span><small>INDOOR EXPERIENCE</small></span></a><h2>VAI FICAR<br/>SÓ OLHANDO?</h2><a className="button button-yellow" href={ticketUrl} target="_blank" rel="noreferrer">BORA VOAR <ArrowUpRight size={17}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} FLY PARK INDOOR</span><span>A DIVERSÃO GANHA ASAS.</span><div><a href="https://instagram.com/fly.indoor" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a><a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={18}/></a></div></div><p className="footer-note">Informações comerciais apresentadas com base nos dados disponíveis no projeto anterior. Confirme preços, atrações, horários e regras com o parque antes de publicar.</p></footer>
    </main>
  );
}