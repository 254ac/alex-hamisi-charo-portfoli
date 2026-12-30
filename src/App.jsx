import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X, Code2, Network, Cpu, GraduationCap, BriefcaseBusiness, ExternalLink, Terminal, Wrench, CheckCircle2 } from 'lucide-react'

const projects = [
  { n:'01', title:'Waa Boys eMagazine', type:'Digital school magazine', desc:'A school community publishing platform featuring news, stories, photo and video posts, reader engagement and an administration dashboard.', stack:['React','Supabase','JavaScript'], url:'https://waa-boys-chronicle-827fp03hv-alexcharo39-9856.vercel.app', image:'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1100&q=85' },
  { n:'02', title:'Ketam Motors', type:'Automotive marketplace', desc:'A Kenyan automotive marketplace concept designed to connect car buyers and sellers through vehicle listings, discovery categories and a trust-first experience.', stack:['React','Next.js','Vercel'], url:'https://ketam-motors-ll369kehp-alexcharo39-9856.vercel.app', image:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1100&q=85' },
  { n:'03', title:'Savannah Explorers', type:'Tourism & booking platform', desc:'A multi-page tourism platform concept connecting travellers with Kenyan destinations, tour packages and booking enquiries.', stack:['PHP','MySQL','JavaScript'], image:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=85' },
  { n:'04', title:'LittleMuka AI', type:'AI application', desc:'A web-based AI chat assistant packaged for Android, designed to make conversational assistance accessible across devices.', stack:['JavaScript','Web','Android'], image:'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1100&q=85' },
  { n:'05', title:'QR Lab Token & Inventory', type:'ICT systems', desc:'A QR-enabled laboratory token workflow alongside practical asset tracking for laptops and school ICT equipment.', stack:['AppSheet','QR','Spreadsheets'], image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1100&q=85' },
  { n:'06', title:'Inventory Management App', type:'Business software', desc:'A stock management application concept focused on item records, stock movement and low-stock notifications.', stack:['Web','Database','JavaScript'], image:'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1100&q=85' },
  { n:'07', title:'2.1-Channel Class-D Amplifier', type:'Electronics prototype', desc:'Hands-on audio electronics prototyping involving amplifier ICs, Bluetooth/MP3 decoding and practical circuit testing.', stack:['TDA7379SA','TDA2030','Audio'], image:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85' },
]

const focus = [
  { icon:Code2, title:'Software development', text:'Building responsive web applications, database-backed systems and useful digital tools.', image:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85', tag:'01 / BUILD' },
  { icon:Network, title:'Networking & ICT', text:'LAN setup, network troubleshooting, system administration and end-user technical support.', image:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85', tag:'02 / CONNECT' },
  { icon:Cpu, title:'Electronics & repair', text:'Mobile motherboard diagnostics, component-level troubleshooting and electronics prototyping.', image:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85', tag:'03 / REPAIR' },
]

const skills = {
  'Software & web':['React','Next.js','JavaScript','PHP','Laravel','Java','Python','Kotlin','HTML & CSS'],
  'Data & platforms':['MySQL','SQLite','Prisma','AppSheet','Database design','REST concepts'],
  'Networking & systems':['LAN administration','Router configuration','Nmap','Wireshark','Linux','Windows'],
  'Hardware & electronics':['Motherboard diagnostics','Micro-soldering','ZXW','S-Finder','Arduino','Verilog'],
}

function SectionTitle({eyebrow,title,copy}) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function App(){
  const [menuOpen,setMenuOpen]=useState(false)
  const close=()=>setMenuOpen(false)
  const nav=[['About','#about'],['Expertise','#expertise'],['Projects','#projects'],['Journey','#journey'],['Contact','#contact']]
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" onClick={close}><span className="brand-mark">AC<span>.</span></span><span className="brand-name">ALEX CHARO<small>TECHNOLOGY & DEVELOPMENT</small></span></a>
      <nav className={menuOpen?'nav-links open':'nav-links'}>{nav.map(([label,href])=><a key={label} href={href} onClick={close}>{label}</a>)}<a className="nav-contact" href="mailto:alexcharo39@gmail.com">Let's talk <ArrowUpRight size={15}/></a></nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> COMPUTER TECHNOLOGY GRADUATE <span className="line"/></div>
          <h1>Turning ideas<br/>into <em>working</em><br/>technology<span className="green-dot">.</span></h1>
          <p className="hero-lead">I'm Alex Hamisi Charo — a developer and hands-on technologist working across software, networks and electronics.</p>
          <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button-quiet" href="#contact">Get in touch <ArrowDownRight size={17}/></a></div>
          <div className="hero-meta"><span><MapPin size={14}/> Kenya</span><span className="meta-divider"/><span>B.Sc. Computer Technology</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-grid"/>
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="portrait-frame hero-portrait"><img src="https://alex-hamisi-charo-portfolio-f28xqwuvi-alexcharo39-9856.vercel.app/alex-hamisi-charo.jpg" alt="Alex Hamisi Charo, Computer Technology graduate"/><div className="portrait-caption"><span>ALEX HAMISI CHARO</span><small>DEVELOPER · ICT · ELECTRONICS</small></div></div>
          <div className="float-label label-top"><span className="tiny-square"/> SOFTWARE ENGINEERING</div>
          <div className="float-label label-bottom">HARDWARE <b>+</b> NETWORKS</div>
          <div className="visual-index">01 <span>/</span> 04</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-band"><div className="section-wrap intro-inner"><span className="eyebrow">A PRACTICAL MINDSET</span><p>Curious by nature. <em>Technical by practice.</em><br/>Focused on building things that solve real problems.</p><span className="intro-stamp">MALINDI<br/>↗ MASENO<br/>KENYA</span></div></section>

      <section className="section-wrap content-section" id="about">
        <SectionTitle eyebrow="01 / ABOUT ME" title={<>More than just<br/><em>writing code.</em></>} copy="I enjoy understanding how technology works from the inside out — from the interface a person uses to the hardware and infrastructure that make it possible."/>
        <div className="about-grid"><div className="about-photo"><img src="https://alex-hamisi-charo-portfolio-f28xqwuvi-alexcharo39-9856.vercel.app/alex-hamisi-charo.jpg" alt="Alex Hamisi Charo in a professional suit"/><span>COMPUTER TECHNOLOGY · 2026</span></div><div className="about-main"><p className="large-copy">My background in Computer Technology gives me a broad view of problem-solving. I can move between building a web application, troubleshooting a network, supporting users and diagnosing electronics.</p><p>I'm a graduate of Maseno University's School of Computing and Informatics. During my ICT attachment at Waa Boys High School, I gained practical experience supporting school systems, managing ICT assets and helping maintain the technology that staff and students rely on.</p><p>I also work independently on mobile motherboard repair, combining careful diagnostics with hands-on electronics skills.</p><div className="about-links"><a className="text-link" href="mailto:alexcharo39@gmail.com">Have a project in mind? <ArrowUpRight size={16}/></a></div></div>
          <div className="about-facts"><div className="fact"><span className="fact-number">01</span><div><b>Computer Technology</b><small>Maseno University · 2026</small></div></div><div className="fact"><span className="fact-number">02</span><div><b>ICT Attachment</b><small>Waa Boys High School</small></div></div><div className="fact"><span className="fact-number">03</span><div><b>Independent Technician</b><small>Mobile motherboard repair</small></div></div><div className="fact"><span className="fact-number">04</span><div><b>Certificate of Appreciation</b><small>Waa Boys High School</small></div></div></div>
        </div>
      </section>

      <section className="section-wrap content-section expertise-section" id="expertise">
        <SectionTitle eyebrow="02 / WHAT I DO" title={<>Three disciplines.<br/><em>One curious mind.</em></>} copy="I like working at the intersection of software, infrastructure and physical technology."/>
        <div className="focus-grid">{focus.map((item,i)=>{const Icon=item.icon;return <motion.article className="focus-card" key={item.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.08}}><div className="focus-image" style={{backgroundImage:`linear-gradient(180deg,rgba(10,13,11,.06),rgba(10,13,11,.78)),url(${item.image})`}}><span>{item.tag}</span><Icon size={27}/></div><div className="focus-body"><h3>{item.title}</h3><p>{item.text}</p></div></motion.article>})}</div>
      </section>

      <section className="skills-band"><div className="section-wrap skills-inner"><div><span className="eyebrow">03 / TOOLKIT</span><h2>Tools I use<br/><em>to make things work.</em></h2><p className="skills-intro">A growing toolkit shaped by coursework, projects, attachment and independent practice.</p></div><div className="skills-list">{Object.entries(skills).map(([group,items],i)=><div className="skill-group" key={group}><div className="skill-group-head"><span>0{i+1}</span><b>{group}</b></div><div className="skill-tags">{items.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></div></section>

      <section className="section-wrap content-section projects-section" id="projects">
        <div className="projects-heading"><SectionTitle eyebrow="04 / SELECTED WORK" title={<>A few things I've<br/><em>worked on.</em></>}/><span className="project-count">07 PROJECTS<br/>PERSONAL & ACADEMIC</span></div>
        <div className="projects-grid">{projects.map((p,i)=><motion.article className="project-card" key={p.n} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:(i%2)*.08}}><div className="project-image" style={{backgroundImage:`linear-gradient(0deg,rgba(9,12,10,.55),transparent 70%),url(${p.image})`}}><span>{p.n} / 07</span><span className="project-type">{p.type}</span></div><div className="project-content"><div className="project-title-row"><h3>{p.title}</h3>{p.url?<a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}><ArrowUpRight size={18}/></a>:<ArrowUpRight size={18}/>}</div><p>{p.desc}</p><div className="project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div>{p.url&&<a className="project-live-link" href={p.url} target="_blank" rel="noreferrer">VISIT LIVE PROJECT <ExternalLink size={13}/></a>}</div></motion.article>)}</div>
      </section>

      <section className="journey-band" id="journey"><div className="section-wrap journey-inner"><SectionTitle eyebrow="05 / THE JOURNEY" title={<>Learning by<br/><em>doing.</em></>}/><div className="timeline"><div className="timeline-item"><span className="timeline-year">2026</span><div className="timeline-icon"><GraduationCap size={19}/></div><div><h3>B.Sc. Computer Technology</h3><p>Maseno University · School of Computing and Informatics</p><small>Second Class Honours (Lower Division)</small></div></div><div className="timeline-item"><span className="timeline-year">2026</span><div className="timeline-icon"><BriefcaseBusiness size={18}/></div><div><h3>ICT Attachment</h3><p>Waa Boys High School</p><small>ICT support, asset management, systems and network operations</small></div></div><div className="timeline-item"><span className="timeline-year">ONGOING</span><div className="timeline-icon"><Wrench size={18}/></div><div><h3>Independent Electronics Repair</h3><p>Mobile motherboard diagnostics & repair</p><small>Practical troubleshooting and component-level work</small></div></div></div></div></section>

      <section className="section-wrap contact-section" id="contact"><div className="contact-top"><span className="eyebrow">06 / START A CONVERSATION</span><span className="contact-availability"><span className="pulse-dot"/> OPEN TO OPPORTUNITIES</span></div><h2>Let's build<br/>something <em>useful.</em></h2><div className="contact-bottom"><p>Interested in working together, discussing a project or sharing an opportunity? I'd be glad to hear from you.</p><a className="button-primary contact-button" href="mailto:alexcharo39@gmail.com">Say hello <ArrowUpRight size={18}/></a></div><div className="contact-details"><a href="mailto:alexcharo39@gmail.com"><Mail size={16}/> alexcharo39@gmail.com</a><a href="https://github.com/254ac" target="_blank" rel="noreferrer"><Github size={16}/> github.com/254ac <ExternalLink size={13}/></a><span><MapPin size={16}/> Malindi / Maseno, Kenya</span></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">AC<span>.</span></span><span className="brand-name">ALEX CHARO<small>TECHNOLOGY & DEVELOPMENT</small></span></a><span>DESIGNED & BUILT WITH CURIOSITY · © 2026</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>
}
export default App