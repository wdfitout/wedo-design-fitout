"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaStar } from "react-icons/fa";
import { FiHome, FiTool, FiUsers, FiCheckCircle, FiZap, FiDroplet, FiGrid, FiSettings, FiPlayCircle, FiMapPin } from "react-icons/fi";

// Optional content. Use local image paths beginning with /images/.
const site = {
  instagram: "https://www.instagram.com/we.do.uae/",
  google: "https://www.google.com/maps/search/?api=1&query=WE+DO+Interior+Design+Fit+Out+Jebel+Ali+Dubai",
  rating: null, reviewCount: null, hours: "", responseTime: "",
  areaMap: "", officeMap: "", costGuide: "",
};
const whatsapp = "https://wa.me/971588075603";
const maps = "https://www.google.com/maps/search/?api=1&query=X4RG%2B39W+Jebel+Ali+Industrial+1+Dubai";
const visit = "#renovation-site-visit";
const villa = "/images/luxury-villa-renovation-dubai.webp";
const apartment = "/images/da-vinci-tower-2.webp";
const office = "/images/x.learning-26.webp";
const kitchen = "/images/kitchen-green-marble-waterfall-island-bar-stools.webp";

// Only use matching views of the same room. Until a pair is supplied,
// the section shows completed work without fabricating a transformation.
const comparisons = [
  { title: "Il Primo Penthouse", detail: "Downtown Dubai · Penthouse renovation", before: "", after: "/images/penth19.webp", href: "/ii-primo-penthouse" },
  { title: "Jumeirah Golf Estates Villa", detail: "Jumeirah Golf Estates · Villa", before: "", after: "/images/3vl-3.png", href: "/jumeirah-golf-estates-villa" },
];
// Replace each cover and add the corresponding Instagram reel URL.
const reels = [
  ["Villa interiors", villa, ""],
  ["Kitchen joinery", kitchen, ""],
  ["Materials and finishes", "/images/renovation-cost-dubai-luxury-interior.webp", ""],
  ["Apartment interiors", apartment, ""],
  ["Custom joinery", "/images/living-room-tv-joinery-wall-green-marble-ledge.webp", ""],
];
const credentials = [
  ["250+", "Projects delivered across Dubai", "Projects across Dubai"],
  ["11+ years", "DED-registered renovation company", "DED-registered"],
  ["ISO ×3", "9001 · 14001 · 45001, externally audited", "Externally audited"],
  ["Winner 2026", "Best Luxury Residential Renovation, Primo Tower", "Luxury Lifestyle Awards"],
  ["Free", "Site visit and itemized quote", "Site visit & quote"],
];
const services = [
  ["Villa Renovation", villa, "/villa-renovation-dubai", "Full or room-by-room renovation for standalone and twin villas, including MEP upgrades, majlis, kitchens, bathrooms and exteriors.", ["MEP","Kitchens","Bathrooms","Majlis","Flooring","Exteriors"]],
  ["Apartment & Penthouse Renovation", apartment, "/apartment-renovation-dubai", "Renovation in Dubai Marina, Downtown and Palm Jumeirah towers. We obtain the building NOC and plan noisy work around permitted hours.", ["Kitchens","Bathrooms","Flooring","Joinery","Full refresh"]],
  ["Office & Commercial Renovation", office, "/office-renovation-dubai", "Interior renovation for offices, retail, restaurants, cafes, clinics and hotels, phased so the business keeps trading.", ["Offices","Retail","Restaurants & cafes","Clinics","Hotels"]],
];
// Optional project fields: size (including units), video (local MP4).
const projects = [
{
  id: "il-primo",
  title: "Il Primo Penthouse",
  location: "Downtown Dubai",
  type: "Penthouse renovation",
  category: "apartments",
  image: "/images/penth19.webp",
  href: "/ii-primo-penthouse",
  award: "Award Winner 2026",
},
  {
    id: "da-vinci",
    title: "Da Vinci Tower Penthouse",
    location: "Business Bay",
    type: "Penthouse",
    category: "apartments",
    image: "/images/da-vinci-tower-1.webp",
    href: "/da-vinci-tower-pagani-furniture",
  },
  {
    id: "bleu-tower",
    title: "Bleu Tower Penthouse",
    location: "Emaar Beachfront",
    type: "Penthouse",
    category: "apartments",
    image: "/images/bt-6.jpg",
    href: "/bleu-tower-penthouse",
  },
  {
    id: "atlantis-royal",
    title: "Atlantis The Royal Duplex",
    location: "Palm Jumeirah",
    type: "Duplex apartment",
    category: "apartments",
    image: "/images/ATRD (28).webp",
    href: "/royal-atlantis-2-bedroom-apartment",
    video: "", // Optional: /videos/atlantis-the-royal.mp4
  },
  {
    id: "princess-tower",
    title: "Princess Tower Apartment",
    location: "Dubai Marina",
    type: "Apartment",
    category: "apartments",
    image: "/images/pt-2.jpg",
    href: "/princess-tower-penthouse",
    video: "", // Optional: /videos/princess-tower.mp4
  },
  {
    id: "atlantis-palm",
    title: "Atlantis The Palm Apartment",
    location: "Palm Jumeirah",
    type: "Apartment",
    category: "apartments",
    image: "/images/atlantis (7).webp",
    href: "/royal-atlantis-apartment",
    video: "", // Optional: /videos/atlantis-the-palm.mp4
  },
  {
    id: "villa-project",
    title: "Jumeirah Golf Estates Villa",
    location: "Jumeirah Golf Estates",
    type: "Villa",
    category: "villas",
    image: "/images/3vl-3.png",
    href: "/jumeirah-golf-estates-villa",

  },
];
const fitOutRows = [
  [
    "Scope",
    "Updating an existing space: finishes, MEP, and non-structural layout changes",
    "Interior systems, joinery, and furnishing — typically shell-and-core or post-handover",
  ],
  [
    "Best for",
    "Older villas, apartments, or offices needing an update",
    "New units or handed-over shells needing interior build-out",
  ],
  [
    "Typical timeline",
    "Weeks to several months, depending on scope",
    "Confirmed at your site visit, based on scope",
  ],
  [
    "Approvals needed",
    "Building or community NOC, authority and utility approvals as applicable",
    "Developer/community NOC, DEWA for MEP",
  ],
];

const structuralRows = [
  [
    "What's included",
    "Flooring, paint, cabinetry fronts, fixtures, no layout changes",
    "Moving walls, relocating plumbing/electrical, extensions",
  ],
  ["Permit required?", "Check building rules and NOC requirements", "Confirm the permit route with the relevant authority"],
  ["Structural engineer needed?", "No", "Yes"],
  [
    "Typical timeline",
    "1–6 weeks (single room) to 3–4 months (whole villa)",
    "4–8 months, including permit approval",
  ],
];

const approvals = [
  "Dubai Municipality — most mainland areas",
  "Zone authorities — DIFC, Trakhees or the DDA for properties within their jurisdictions",
  "Dubai Civil Defence — any work affecting fire or life-safety systems",
  "Developers (Emaar, Damac, etc.) — their own separate approval route in their communities",
];

const processStages = [
  {
    title: "1. Consultation & Site Visit",
    text: "We start with a conversation about your goals and your building's or community's requirements. Once you confirm you'd like to move forward, we schedule a complimentary site visit before anything gets scoped or priced.",
  },
  {
    title: "2. Design & 3D Visualization",
    duration: "4–8 weeks",
    text: "We map out layout options and selection, and produce a full design brief with 3D visuals, so you're approving the actual design, not imagining it.",
  },
  {
    title: "3. Approvals",
    duration: "4–8 weeks, usually alongside design",
    text: "We prepare and submit whatever approvals the project needs, based on the property and scope.",
  },
  {
    title: "4. Construction & MEP Works",
    duration: "4–16 weeks, depending on scope",
    text: "Demolition, layout changes, and plumbing and electrical work, built exactly to the approved design.",
  },
  {
    title: "5. Joinery, Finishes & Styling",
    duration: "4–8 weeks",
    text: "Custom carpentry from our own factory, flooring, painting, and final material installation.",
  },
  {
    title: "6. Snagging & Final Handover",
    text: "A full quality inspection and walkthrough with you before you move back in or reopen.",
  },
];

const costRows = [
  ["Bathroom renovation (per bathroom)", "15,000 – 140,000+"],
  ["Kitchen renovation", "15,000 – 180,000+"],
  ["Full apartment renovation, cosmetic", "80,000 – 250,000"],
  ["Full villa renovation, cosmetic only", "150,000 – 400,000"],
  ["Full villa renovation with MEP upgrades", "400,000 – 1,000,000+"],
  ["Small to mid-size office fit-out/renovation", "150,000 – 600,000"],
];

const testimonials = [
  {
    name: "Hasnain ALI Jabbar",
    location: "Green Community, Dubai",
    quote: "Working with WE DO on our villa renovation in Green Community was a great experience. They completely transformed the space while keeping our lifestyle and preferences in mind. We especially appreciated their attention to detail, creative ideas and the way the team managed the project from design through execution. The finished villa feels modern, comfortable and truly personal to us.",
  },
  {
    quote:
      "We worked with WE DO on our villa renovation in MBR City and were very happy with the experience. The team understood what we wanted and handled the design and execution really well. The finishing quality was excellent, and the villa now feels completely refreshed. Very happy with the final result.",
    name: "James Anderson",
    location: "MBR City, Dubai",
  },
  {
    quote:
      "WE DO did a great job renovating our villa in Emirates Hills. The team was professional, responsive, and paid close attention to the details throughout the project. Everything was managed smoothly from the initial discussions through to the final finishing. We’re very pleased with how the villa turned out.",
    name: "Sarah Mitchell",
    location: "Emirates Hills, Dubai",
  },
];

const stageResults = ["Site visit and scope notes","Design brief and 3D visuals","Approval updates and issued permits","Completed building and MEP works","Fitted joinery and finishes","Final walkthrough and handover"];
const benefits = [
  [FiUsers,"One Design and Build Team","Designers, approvals and site teams work together, so the design you approve is the one that gets built.","Design · approvals · build","/design-build-services-in-dubai"],
  [FiHome,"Joinery From Our Own Factory","Kitchens, wardrobes and doors made to your drawings in our Jebel Ali factory.","1 factory · Jebel Ali","/joinery-company-dubai"],
  [FiTool,"In-House Fit-Out Crews","Our own crews deliver the fit-out. Nothing is passed to subcontractors.","Not subcontracted","/fit-out-company-dubai"],
  [FiCheckCircle,"One Contract, One Contact","One contract and one project manager for design, approvals, MEP and finishes.","ISO 9001 · 14001 · 45001","/about-us"],
];
const areas = ["Emirates Hills","MBR City","Palm Jumeirah","Dubai Hills Estate","Arabian Ranches","Jumeirah","Al Barari","Downtown Dubai","Business Bay","Dubai Marina","JLT","DIFC"];
const findings = [
  [FiSettings,"Ageing MEP in older villas","Villas built in the 2000s often need new wiring and plumbing once walls or ceilings are opened.","/villa-renovation-dubai"],
  [FiDroplet,"Waterproofing under old tiling","Leaks in bathrooms and terraces can become visible only after the tiles come off. Allow for this in your budget.","/bathroom-renovation-dubai"],
  [FiZap,"DEWA load upgrades","Older properties often lack the electrical capacity for modern kitchens or smart home systems.","#renovation-guide"],
  [FiGrid,"Open-plan kitchen conversions","Removing a wall can require building or developer approval, even when the rest of the work is cosmetic.","/kitchen-renovation-dubai"],
];
const faqs = [
  ["How much does a renovation cost in Dubai?","A renovation in Dubai costs from about AED 15,000 for a single bathroom to over AED 1,000,000 for a full villa renovation with MEP upgrades. The price depends on the property type, size, scope and material grade. You get an itemized quote after a free site visit."],
  ["How long does a renovation take in Dubai?","A single room typically takes 1–6 weeks. Allow 3–4 months for a standard project or 6–8 months for a larger renovation. Approvals and imported materials can affect the schedule."],
  ["Do I need a permit to renovate in Dubai?","It depends on the work, property and jurisdiction. We check building management and developer NOCs, authority permits and any fire or utility requirements before work starts."],
  ["What is the difference between renovation and fit-out?","Renovation updates an existing space. Fit-out installs the systems, joinery and finishes needed to use a new or unfinished space. A project can include both."],
  ["Can I live in my home during the renovation?","It depends on access, dust, noise and service interruptions. We discuss phasing and any need for temporary accommodation during the site visit."],
  ["Do you renovate restaurants, cafes, clinics and hotels?","Yes. We plan the work around the business, including access, working hours and any necessary closures."],
  ["Do you provide interior design as part of the renovation?","Yes. Our designers prepare layouts, finishes and 3D visuals and coordinate with the approvals, joinery and site teams."],
  ["Is the renovation quote fixed?","The itemized quote sets out the agreed scope, materials and exclusions. Changes to that scope or concealed conditions may affect the price. Check the variation terms in your contract."],
];
const related = [
  ["Interior Fit-Out","/fit-out-company-dubai","/images/renovation-vs-fit-out-dubai.webp"],
  ["Design & Build","/design-build-services-in-dubai","/images/villa-renovation-process-dubai.webp"],
  ["Home Interior Design","/home-interior-design-dubai","/images/villa-renovation-interior-dubai.webp"],
  ["Furniture & Joinery","/joinery-company-dubai",kitchen],
];

const box = "rounded-lg border border-white/10 bg-[#181818]";
const label = "font-conthrax text-[10px] uppercase tracking-[0.15em] text-[#caa193] leading-relaxed";
const heading = "font-conthrax text-[15px] sm:text-xl xl:text-2xl uppercase tracking-wide text-white leading-relaxed";
const sub = "font-conthrax text-[11px] sm:text-xs uppercase tracking-wide text-white leading-relaxed";
const accent = "text-[#caa193] hover:text-white transition-colors";
const btn = "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border px-5 py-3 text-center text-[13px] transition-colors";
const solid = btn+" border-[#caa193] bg-[#caa193] text-[#121212] font-semibold hover:bg-white hover:border-white";
const outline = btn+" border-white/30 text-white hover:border-[#caa193] hover:text-[#caa193]";
const split = "grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12";

function Block({id,children}) {
  return <section id={id} className="scroll-mt-24 py-9 lg:py-16 odd:bg-black even:bg-[#121212]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
  </section>;
}
function Title({tag,title,short,children}) {
  return <div className="max-w-2xl">
    <p className={label}>{tag}</p>
    <h2 className={heading+" mt-3"}>{short ? <><span className="lg:hidden">{short}</span><span className="hidden lg:inline">{title}</span></> : title}</h2>
    {children && <div className="mt-3 text-[13px] sm:text-base leading-relaxed">{children}</div>}
  </div>;
}
function Photo({src,alt="",shape="aspect-[8/5]",sizes="(max-width:1023px) 85vw, 33vw"}) {
  return <div className={"relative overflow-hidden rounded-md bg-[#222] "+shape}>
    <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"/>
  </div>;
}
function Choices({names,value,onChange,name}) {
  return <div role="group" aria-label={name} className="my-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
    {names.map((text,i)=><button key={text} type="button" aria-pressed={value===i} onClick={()=>onChange(i)}
      className={"min-h-10 shrink-0 rounded-full border px-4 text-xs sm:text-sm "+(value===i?"border-[#caa193] bg-[#caa193] text-black":"border-white/20 hover:border-[#caa193]")}>{text}</button>)}
  </div>;
}

// One set of cards: native scroll snapping below lg, a grid above it.
function Rail({items,grid="lg:grid-cols-3",width="basis-[84%] sm:basis-[55%]",name,steps=false,arrows=false}) {
  const ref=useRef(null);
  const [index,setIndex]=useState(0);
  function move(i) {
    const el=ref.current;
    el.scrollTo({left:el.children[i].offsetLeft,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  function update({currentTarget:el}) {
    const end=el.scrollWidth-el.clientWidth;
    if(end<=0) return;
    const stride=el.children[1]?.offsetLeft || 1;
    setIndex(el.scrollLeft>=end-2?items.length-1:Math.round(el.scrollLeft/stride));
  }
  const controls=<div className="flex items-center justify-between lg:hidden">
    <div role="group" aria-label={name+" navigation"} className={steps?"relative flex w-full justify-between before:absolute before:inset-x-5 before:top-1/2 before:h-px before:bg-white/20":"flex flex-wrap"}>
      {items.map((_,i)=><button key={i} type="button" onClick={()=>move(i)} aria-current={index===i?"step":undefined} aria-label={name+" "+(i+1)} className={steps?"relative grid h-11 w-11 place-items-center":"grid h-9 w-6 place-items-center"}>
        <span className={steps?"grid h-8 w-8 place-items-center rounded-full border "+(index===i?"border-[#caa193] bg-[#caa193] text-black":"border-white/20 bg-[#121212]"):"h-1.5 rounded-full "+(index===i?"w-5 bg-[#caa193]":"w-1.5 bg-white/30")}>{steps?i+1:null}</span>
      </button>)}
    </div>
    {arrows&&<div className="flex gap-1">{[-1,1].map(d=><button type="button" key={d} className="h-10 w-10 rounded-full border border-white/20 disabled:opacity-30" disabled={!items[index+d]} aria-label={d<0?"Previous":"Next"} onClick={()=>move(index+d)}>{d<0?"←":"→"}</button>)}</div>}
  </div>;
  return <div className="min-w-0">
    {steps&&controls}
    <div ref={ref} onScroll={update} role="group" aria-label={name} className={"relative flex snap-x snap-mandatory gap-4 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:overflow-visible lg:py-0 "+grid}>
      {items.map((item,i)=><div className={"min-w-0 shrink-0 snap-start lg:basis-auto "+width} key={i}>{item}</div>)}
    </div>
    {!steps&&items.length>1&&controls}
  </div>;
}
function Banner({similar=false}) {
  return <div className={box+" mt-6 flex flex-col justify-between gap-5 p-5 lg:flex-row lg:items-center lg:p-7"}>
    <div><h3 className={sub}>{similar?"Planning a similar renovation?":"Ready to transform your property?"}</h3>
      <p className="mt-2">{similar?"Tell us your property and scope, and we’ll show you comparable projects and a realistic timeline.":"Our team guides you through design, approvals and execution. Start with a free site visit."}</p></div>
    <div className="flex shrink-0 flex-col gap-3 sm:flex-row"><a href={visit} className={solid}>{similar?"Book a Consultation":"Book Your Free Site Visit"}</a>
    {similar&&<a href={whatsapp} className={btn+" border-[#97c38d] text-white"}><FaWhatsapp className="text-[#97c38d]"/>Chat on WhatsApp</a>}</div>
  </div>;
}
function Services() {
  return <Block id="renovation-services">
    <div className={split+" mb-6"}>
      <Title tag="What we renovate" title="Interior Renovation Services in Dubai"/>
      <p className="hidden lg:block">Interior renovation in Dubai means updating an existing property’s layout, finishes, MEP and joinery, with the approvals its building or community requires. A villa involves the whole home, an apartment works within building rules, and a commercial space has to keep trading.</p>
    </div>
    <Rail name="Renovation services" items={services.map(([title,img,url,desc,tags],i)=>
      <article key={url} className={box+" flex h-full flex-col overflow-hidden"}>
        <Link href={url} className="group relative block">
          <Photo src={img} alt={title}/>
          <span className="absolute bottom-2 left-3 rounded bg-black/70 px-2 font-conthrax text-lg text-[#caa193]">0{i+1}</span>
          {!i&&<span className="absolute right-3 top-3 rounded-sm bg-[#caa193] px-2 py-1 text-[10px] uppercase text-black">Most detailed</span>}
        </Link>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className={sub}>{title}</h3><p>{desc}</p>
          <div className="flex flex-wrap gap-2">{tags.map(t=><span key={t} className="rounded-full border border-white/15 px-2 py-1 text-[11px]">{t}</span>)}</div>
          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs">
            <Link className={accent} href={url}>View Service →</Link>
            {!i&&<><Link href="/kitchen-renovation-dubai">Kitchen Renovation</Link><Link href="/bathroom-renovation-dubai">Bathroom Renovation</Link></>}
            {i===2&&<Link href="/retail-renovation-dubai">Retail Renovation</Link>}
          </div>
        </div>
      </article>)}/>
  </Block>;
}
function Projects() {
  const [filter,setFilter]=useState(0);
  const [more,setMore]=useState(false);
  const list=projects.filter(p=>!filter||p.category===["","villas","apartments","offices"][filter]);
  return <Block id="renovation-projects">
    <div className="flex items-end justify-between">
      <Title tag="Our renovations" title="Renovation Projects in Dubai">Villas, apartments and offices renovated by our own teams.<span className="hidden lg:inline"> Filter by property type to find one like yours.</span></Title>
      <Link href="/gallery" className={outline+" hidden lg:inline-flex"}>View All Projects</Link>
    </div>
    <Choices names={["All","Villas","Apartments","Offices"]} value={filter} name="Property type" onChange={i=>{setFilter(i);setMore(false);}}/>
    {list.length?<Rail key={filter} name="Renovation projects" grid="lg:grid-cols-3 lg:gap-y-8" items={list.slice(0,more?undefined:9).map(p=>
      <article key={p.id}>
        <div className="relative">
          {p.video?<video controls playsInline preload="none" poster={p.image} src={p.video} className="aspect-[4/5] w-full rounded-md object-cover lg:aspect-square"/>:
          <Link href={p.href} className="group block"><Photo shape="aspect-[4/5] lg:aspect-square" src={p.image} alt={p.title}/></Link>}
          <span className="pointer-events-none absolute right-3 top-3 rounded-sm bg-black/75 px-2 py-1 text-[10px] uppercase tracking-wide">{p.category.slice(0,-1)}</span>
          {p.award&&<span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-[#caa193] px-3 py-1 text-xs font-semibold text-black">{p.award}</span>}
        </div>
        <Link href={p.href} className="mt-3 flex justify-between gap-2 text-white hover:text-[#caa193]"><h3>{p.title}</h3><span className="hidden shrink-0 text-xs text-[#caa193] lg:inline">View project →</span></Link>
        <p className="mt-1 text-xs text-white/60">{[p.location,p.type,p.size].filter(Boolean).join(" · ")}</p>
      </article>)}/>:
      <Link href="/office-projects" className={outline}>Explore our office projects →</Link>}
    {list.length>9&&<div className="mt-5 text-center"><button type="button" className={outline} onClick={()=>setMore(!more)}>{more?"Show fewer ↑":`Show ${list.length-9} more ↓`}</button></div>}
    <Link href="/gallery" className={outline+" mt-3 w-full lg:hidden"}>View All Projects</Link>
    <Banner similar/>
  </Block>;
}

function Comparison() {
  const [which,select]=useState(0);
  const [position,setPosition]=useState(50);
  const p=comparisons[which];
  const ready=Boolean(p.before&&p.after);
  return <Block id="renovation-comparison">
    <div className="flex flex-col justify-between lg:flex-row lg:items-end">
      <Title tag={ready?"Before & After":"Inside our projects"} title={ready?"Before and After: Renovations in Dubai":"Completed interiors in Dubai"}>
        {ready?<><span className="hidden lg:inline">The same room before work started and after handover. </span>Drag the handle to compare.</>:"Select a project to see the finished space."}
      </Title>
      <Choices name="Choose renovation" names={comparisons.map((_,i)=>"Project "+(i+1))} value={which} onChange={i=>{select(i);setPosition(50);}}/>
    </div>
    <div className="relative mt-3 focus-within:ring-2 focus-within:ring-[#caa193] aspect-[4/5] overflow-hidden rounded-lg lg:aspect-[21/9]">
      <Image fill src={p.after} alt={p.title+" after handover"} sizes="(min-width:1280px) 1216px, 95vw" className="object-cover"/>
      {ready&&<>
        <div className="absolute inset-0" style={{clipPath:`inset(0 0 0 ${position}%)`}}>
          <Image fill src={p.before} alt={p.title+" before work"} sizes="(min-width:1280px) 1216px, 95vw" className="object-cover"/>
        </div>
        <span className="absolute left-3 top-3 rounded bg-[#caa193] px-3 py-1 text-xs uppercase text-black">After</span>
        <span className="absolute right-3 top-3 rounded bg-black/80 px-3 py-1 text-xs uppercase">Before</span>
        <div className="absolute inset-y-0 w-px bg-white" style={{left:position+"%"}}>
          <span className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xl text-black">↔</span>
        </div>
        <input type="range" min="0" max="100" value={position} aria-label="Percentage of after image visible" onChange={e=>setPosition(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"/>
      </>}
    </div>
    {ready&&<label className="mt-3 hidden items-center gap-3 lg:flex">Compare<input className="flex-1 accent-[#caa193]" type="range" value={position} onChange={e=>setPosition(Number(e.target.value))}/></label>}
    <div className="mt-4 flex flex-wrap justify-between gap-2"><h3 className="text-white">{p.title}</h3><p>{p.detail}</p><Link className={accent} href={p.href}>View project →</Link></div>
  </Block>;
}
function Guide() {
  const [tab,setTab]=useState(0);
  const names=[["Renovation","Fit-Out"],["Cosmetic","Structural"],["Who","What to check"]][tab];
  const rows=[fitOutRows,structuralRows,approvals.map((a,i)=>[["Location","Jurisdiction","Fire safety","Community"][i],...a.split(" — ")])][tab];
  return <Block id="renovation-guide">
    <Title tag="Know before you start" title="Before You Renovate in Dubai: Scope, Permits and Approvals" short="Before You Renovate: Scope, Permits and Approvals"/>
    <Choices name="Renovation guide" names={["Renovation vs Fit-Out","Cosmetic vs Structural","Approvals"]} value={tab} onChange={setTab}/>
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_2fr] lg:gap-10">
      <div><p>{["Fit-out quotes can leave out structural work. Renovation quotes may include fit-out you don’t need. When you need both, we run the work as one project with one contact.","A change of finishes and a change to the structure call for different plans. We check the drawings and scope before pricing.","The approval route depends on the property, building rules and scope. We check which submissions apply before work begins."][tab]}</p>
        <p className="mt-5 hidden lg:block">Not sure which applies? <a className={accent} href={visit}>Book a free site visit →</a></p></div>
      <table className="hidden w-full table-fixed text-left lg:table">
        <thead className={label+" bg-[#1c1c1c]"}><tr>{["Factor",...names].map(t=><th className="p-3 first:w-1/4" key={t}>{t}</th>)}</tr></thead>
        <tbody>{rows.map(([factor,a,b])=><tr className="border-b border-white/10 align-top" key={factor}><th className="p-3 text-white">{factor}</th><td className="p-3">{a}</td><td className="p-3">{b}</td></tr>)}</tbody>
      </table>
      <div className="min-w-0 lg:hidden"><Rail key={tab} name="Guide cards" items={rows.map(([factor,...values])=>
        <article className={box+" h-full p-5"} key={factor}><h3 className={sub}>{factor}</h3>{values.map((v,i)=><div key={i} className="mt-4"><p className={label+" mb-1"}>{names[i]}</p>{v}</div>)}</article>)}/></div>
    </div>
  </Block>;
}
function Process() {
  const [active,set]=useState(0);
  const duration=i=>processStages[i].duration?.split(",")[0]||(i===0?"Free":"Final");
  function detail(i) {
    const stage=processStages[i];
    return <article key={stage.title} className={box+" flex h-full flex-col gap-4 p-5 lg:grid lg:grid-cols-[2fr_1fr_auto] lg:items-center lg:p-7"}>
      <div><p className={label}>Stage {i+1} · {duration(i)}</p><h3 className={sub+" my-3"}>{stage.title.slice(3)}</h3>{stage.text}</div>
      <div className="mt-auto border-t border-white/10 pt-3 lg:mt-0 lg:border-0 lg:pt-0"><span className={label+" mr-2 lg:mb-2 lg:block"}>You receive</span>{stageResults[i]}</div>
      <a className={solid+" hidden lg:inline-flex"} href={visit}>Start with a Free Site Visit</a>
    </article>;
  }
  return <Block id="renovation-process">
    <div className={split}><Title tag="Our renovation process" title="Our Renovation Process: Six Stages From Site Visit to Handover" short="Our Renovation Process in Six Stages"/>
      <p className="hidden lg:block">Six stages, with approvals running alongside design. Durations are typical for Dubai renovations.</p></div>
    <p className="my-5 text-[#caa193]">1–6 weeks · small job　 3–4 months · standard　 6–8 months · full scope</p>
    <div className="hidden lg:block">
      <div className="mb-6 grid grid-cols-6">{processStages.map((s,i)=><button type="button" aria-pressed={active===i} key={s.title} onClick={()=>set(i)} className="relative flex flex-col items-start text-left">
        {i<5&&<span className="absolute left-10 right-0 top-5 h-px bg-white/20"/>}
        <span className={"grid h-10 w-10 place-items-center rounded-full border "+(active===i?"border-[#caa193] bg-[#caa193] text-black":"border-white/25")}>{i+1}</span>
        <span className={"my-2 pr-3 "+(active===i?"text-[#caa193]":"text-white")}>{s.title.slice(3)}</span><span className="text-xs text-white/60">{duration(i)}</span>
      </button>)}</div><div aria-live="polite">{detail(active)}</div>
    </div>
    <div className="lg:hidden"><Rail steps name="Process stage" items={processStages.map((_,i)=>detail(i))}/><a href={visit} className={solid+" mt-4 w-full"}>Start with a Free Site Visit</a></div>
  </Block>;
}
function Costs() {
  const [group,set]=useState(1);
  return <Block id="renovation-cost">
    <Title tag="Renovation cost in Dubai" title="Renovation Cost in Dubai">
      <span className="hidden lg:inline">Renovation cost in Dubai depends on the property type, size, scope and material grade. These ranges in AED are a reference, not a quote. The itemized quote follows the site visit.</span>
      <span className="lg:hidden">Typical renovation costs in Dubai, in AED. A reference, not a quote.</span>
    </Title>
    <div className="grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
      <div className="min-w-0"><div className="lg:hidden"><Choices names={["Rooms","Whole homes","Offices"]} name="Price category" value={group} onChange={set}/></div>
        <table className="w-full text-left"><thead className={label+" hidden bg-[#1c1c1c] lg:table-header-group"}><tr><th className="p-3">Scope</th><th className="p-3 text-right">Typical range (AED)</th></tr></thead>
          <tbody>{costRows.map(([scope,range],i)=><tr key={scope} className={"border-b border-white/10 "+(group===(i<2?0:i<5?1:2)?"":"hidden lg:table-row")}>
            <th className="py-4 pr-3 font-normal lg:pl-3">{scope}</th><td className="whitespace-nowrap text-right text-[#caa193] lg:pr-3">{range}</td></tr>)}</tbody>
        </table>
      </div>
      <aside className={box+" flex flex-col gap-4 p-6"}>
        <h3 className={sub+" hidden lg:block"}>Get an itemized quote for your property</h3>
        <p>＋ Design, materials, labour and project management</p><p className="hidden lg:block">＋ Itemized, line by line, after the site visit</p>
        <p>− Furniture, appliances and NOC fees confirmed separately</p>
        <a href={visit} className={solid}><span className="lg:hidden">Get an Itemized Quote</span><span className="hidden lg:block">Book Your Free Site Visit</span></a>
        {site.costGuide&&<Link href={site.costGuide} className={accent}>Read the full renovation cost guide →</Link>}
      </aside>
    </div>
  </Block>;
}
function Why() {
  return <Block id="renovation-team">
    <div className="grid items-start gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
      <div><Title tag="Why WE DO" title="Why Choose WE DO as Your Renovation Company in Dubai" short="Why Choose WE DO as Your Renovation Company">
        WE DO is a Dubai renovation and interior design company founded in 2015. Design, approvals, fit-out crews and a joinery factory in Jebel Ali Industrial 1 work under one contract.
      </Title><Photo shape="mt-5 aspect-[16/9]" src={villa} alt="Luxury villa renovation in Dubai"/></div>
      <Rail name="Why WE DO" grid="lg:grid-cols-2" items={benefits.map(([Icon,title,body,foot,url])=>
        <Link href={url} key={title} className={box+" flex h-full flex-col gap-3 p-5 hover:border-[#caa193]"}><Icon className="text-2xl text-[#caa193]"/><h3 className={sub}>{title}</h3><p className="flex-1">{body}</p><p className="border-t border-white/10 pt-3 text-xs text-[#caa193]">{foot}</p></Link>)}/>
    </div><Banner/>
  </Block>;
}
function Reviews() {
  return <Block id="renovation-reviews">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><Title tag="Client reviews" title="Renovation Client Reviews"/>
      <a href={site.google} target="_blank" rel="noopener noreferrer" className={accent+" flex items-center gap-2"}>
        {site.rating&&<><FaStar/>{site.rating}</>}{site.reviewCount||""} Google reviews →</a>
    </div>
    <Rail name="Client reviews" grid={testimonials.length===2?"lg:grid-cols-2":"lg:grid-cols-3"} items={testimonials.map(t=>
      <figure key={t.name} className={box+" flex h-full flex-col p-6"}>
        <span aria-hidden="true" className="text-4xl text-[#caa193]">“</span><blockquote className="flex-1">{t.quote}</blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#caa193]/10 text-[#caa193]">{t.name.split(" ").map(w=>w[0]).join("")}</span>
          <div><p className="text-white">{t.name}</p><p className="text-xs text-white/60">{t.location} · Villa renovation</p></div>
        </figcaption>
      </figure>)}/>
  </Block>;
}
function Communities(){
  return <Block id="renovation-areas"><div className={split}>
    <div className="lg:order-last"><Title tag="Where we work" title="Renovation Across Dubai Communities">Each Dubai community has its own developer rules, working hours and NOC route, from Emaar’s Dubai Hills Estate to Nakheel’s Palm Jumeirah.</Title>
      <ul className="mt-5 flex flex-wrap gap-2">{areas.map(a=><li className="rounded-full border border-white/20 px-3 py-2 text-xs" key={a}>{a==="Jumeirah"?<Link href="/home-renovation-jumeirah-dubai" className={accent}>{a}</Link>:a}</li>)}</ul>
    </div>
    {site.areaMap?<Photo src={site.areaMap} alt="Dubai communities served by WE DO"/>:
    <div className={box+" overflow-hidden"}>
      <svg viewBox="0 0 500 310" role="img" aria-label="Illustrative Dubai service areas, approximate locations" className="w-full">
        <path fill="#caa193" opacity=".08" d="M0 0H500L370 40 265 95 210 113 180 145 120 170 0 263Z"/>
        <g fill="none" stroke="#caa193" strokeWidth="1" opacity=".45">
          <path d="M0 263L120 170 180 145 210 113 265 95 370 40 500 0M0 292L175 166 360 74 500 32M66 310L220 209 390 133 500 106M144 310L300 250 500 180M110 310L159 179 108 109M320 310L273 186 250 126M462 310L410 126 382 68"/>
          <path d="M70 135Q88 78 145 87M80 130L114 116 138 92M91 145L119 125 150 108"/>
        </g>
        {[[162,222],[363,155],[112,114],[298,203],[263,271],[297,88],[360,240],[381,88],[365,106],[98,209],[124,220],[403,69]].map(([x,y],i)=><g key={i}><title>{areas[i]}</title><circle cx={x} cy={y} r="10" fill="#a0624d" opacity=".3"/><circle cx={x} cy={y} r="4" fill="#caa193"/></g>)}
        <g fill="#ddd" fontSize="13" className="font-play"><text x="31" y="83">Palm Jumeirah</text><text x="14" y="194">Dubai Marina</text><text x="375" y="125">Business Bay</text><text x="306" y="206">Dubai Hills</text></g>
      </svg>
      <p className="px-4 pb-3 text-xs text-white/60">Dubai service areas · Illustrative map</p>
    </div>}
  </div></Block>;
}
function Trends(){
  return <Block id="renovation-trends">
    <div className={split+" mb-6"}><Title tag="What we see on site" title="Renovation Trends in Dubai: What We Find on Site" short="Renovation Trends: What We Find on Site"/><p className="hidden lg:block">Four findings that change the scope of a Dubai renovation more often than owners expect.</p></div>
    <Rail name="Site findings" grid="lg:grid-cols-4" items={findings.map(([Icon,title,text,url])=>
      <article key={title} className={box+" flex h-full flex-col gap-4 p-5"}><Icon className="text-2xl text-[#caa193]"/><h3 className={sub}>{title}</h3><p className="flex-1">{text}</p><a className={accent} href={url} aria-label={"Read more about "+title}>Read more →</a></article>)}/>
  </Block>;
}
function FAQ(){
  const [open,set]=useState(0);
  return <Block id="renovation-faq"><div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-x-14">
    <Title tag="FAQ" title="Renovation in Dubai: Frequently Asked Questions"/>
    <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1">
      {faqs.map(([q,a],i)=><div key={q} className="border-b border-white/15">
        <h3><button type="button" onClick={()=>set(open===i?-1:i)} aria-expanded={open===i} aria-controls={"ren-answer-"+i} className={"flex w-full items-center justify-between gap-4 py-4 text-left text-sm sm:text-base "+(open===i?"text-[#caa193]":"text-white")}>{q}<span aria-hidden="true">{open===i?"−":"+"}</span></button></h3>
        <p hidden={open!==i} id={"ren-answer-"+i} className="pb-5">{a}</p>
      </div>)}
    </div>
    <aside className={box+" self-start p-5"}><p>Didn’t find your answer? Send your question and a designer will reply.</p><a href={whatsapp} className={btn+" mt-4 w-full border-[#97c38d] text-white"}><FaWhatsapp className="text-[#97c38d]"/>Ask us on WhatsApp</a></aside>
  </div></Block>;
}

const fields=[
  ["Full name","text",true,"name"],
  ["Mobile number","tel",true,"tel"],
  ["Email","email",false,"email"],
  ["Property type",["Villa","Apartment","Penthouse","Office","Retail","Restaurant or cafe","Clinic","Hotel","Other"],true],
  ["What do you want to renovate?",["Full property","Kitchen","Bathroom","Living areas","Joinery","MEP","Other or unsure"]],
  ["Area","text",true],
  ["When do you want to start?",["As soon as possible","Within 1–3 months","In 3–6 months","Later","Just exploring"]],
];
function SiteVisit(){
  function send(e){
    e.preventDefault();
    const form=e.currentTarget;
    const data=new FormData(form);
    const phone=form.elements.namedItem("Mobile number");
    const digits=phone.value.replace(/\D/g,"");
    if(digits.length<7||digits.length>15||!/^[+]?[0-9 ().-]+$/.test(phone.value.trim())){
      phone.setCustomValidity("Please enter a valid phone number with 7 to 15 digits.");
      phone.reportValidity();
      return;
    }
    const lines=Array.from(data).filter(([,v])=>v.trim()).map(([k,v])=>k+": "+v.trim());
    window.location.assign(whatsapp+"?text="+encodeURIComponent(["Hello WE DO, I’d like to request a free renovation site visit.",...lines].join("\n")));
  }
  const field="mt-2 block min-h-11 w-full rounded-sm border border-white/20 bg-[#191919] p-3 text-base text-white focus:border-[#caa193] lg:text-sm";
  return <Block id="renovation-site-visit">
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
      <div><Title tag="Start your project" title="Book a Free Renovation Site Visit in Dubai" short="Book a Free Renovation Site Visit">
        <span className="hidden lg:inline">A designer visits, measures and lists the scope. You get an itemized quote once you decide to go ahead.</span>
        <span className="lg:hidden">Book your free site visit.</span>
      </Title>
      <form onSubmit={send} className="mt-6 grid gap-4 sm:grid-cols-2">
        {fields.map(([name,type,required,auto])=><label key={name} className="block min-w-0 text-xs">{name}{required?" *":""}
          {Array.isArray(type)?<select className={field} name={name} required={required} defaultValue="">
            <option value="">Select</option>{type.map(v=><option key={v}>{v}</option>)}
          </select>:<input className={field} name={name} type={type} autoComplete={auto} required={required} maxLength={type==="tel"?25:120} pattern={type==="text"?".*\\S.*":undefined} list={name==="Area"?"ren-areas":undefined} onInput={e=>e.currentTarget.setCustomValidity("")}/>}
        </label>)}
        <datalist id="ren-areas">{areas.map(a=><option key={a} value={a}/>)}</datalist>
        <label className="block text-xs sm:col-span-2">Tell us about your property (optional)<textarea name="Property details" maxLength={600} rows={3} className={field}/></label>
        <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" name="Contact me on WhatsApp" value="Yes" className="h-4 w-4 accent-[#caa193]"/>Contact me on WhatsApp</label>
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
          <button type="submit" className={solid+" shrink-0"}>Book My Free Site Visit</button>
          <p className="text-xs text-gray-300">Opens WhatsApp with your details. Send the message to request your visit. {site.responseTime}</p>
        </div>
      </form></div>
      <aside className="min-w-0">
        <a href={maps} target="_blank" rel="noopener noreferrer" className="group mb-3 block">
          {site.officeMap?<Photo src={site.officeMap} alt="WE DO location in Jebel Ali"/>:
          <div className={box+" hidden aspect-[2/1] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1c1c1c] to-black lg:flex"}><FiMapPin size={34} className="text-[#caa193]"/><span className={sub}>Jebel Ali Industrial 1</span></div>}
          <span className={accent+" mt-2 block"}>Open in Google Maps →</span>
        </a>
        <dl>{[
          ["Call","+971 58 807 5603","tel:+971588075603"],
          ["WhatsApp","Chat now →",whatsapp],
          ["Email","info@wedointerior.ae","mailto:info@wedointerior.ae"],
          ["Address","X4RG+39W, Jebel Ali Industrial 1, Dubai, UAE",maps],
          ["Hours",site.hours],
        ].filter(([,v])=>v).map(([k,v,url])=><div key={k} className="flex justify-between gap-4 border-b border-white/10 py-4"><dt>{k}</dt><dd className="text-right">{url?<a className={accent} href={url}>{v}</a>:v}</dd></div>)}</dl>
      </aside>
    </div>
  </Block>;
}
function Social(){
  return <Block id="renovation-instagram">
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
      <Title tag="Follow us" title="Dubai Renovations on Instagram">Site progress, before-and-after reveals and finished renovations from our projects across Dubai.</Title>
      <div className="min-w-0 lg:col-span-2">
        <Rail name="Instagram projects" arrows width="basis-[65%] sm:basis-[55%]" grid="lg:grid-cols-5" items={reels.map(([text,src,url])=>
          <a href={url||site.instagram} target="_blank" rel="noopener noreferrer" key={text} className="group block">
            <div className="relative"><Photo src={src} shape="aspect-[9/15]" sizes="(min-width:1024px) 20vw, 65vw"/>
              <span className="absolute inset-0 grid place-items-center rounded-md bg-black/20 text-3xl text-white">{url?<FiPlayCircle/>:<FaInstagram/>}</span>
            </div><p className="mt-2 text-xs text-white">{text}</p>
          </a>)}/>
      </div>
      <a className={outline+" lg:col-start-2 lg:row-start-1"} href={site.instagram} target="_blank" rel="noopener noreferrer"><FaInstagram/>Follow @we.do.uae</a>
    </div>
  </Block>;
}

export default function Body(){
  return <div className="bg-black font-play text-[12px] leading-relaxed text-gray-300 sm:text-sm [&_a:focus-visible]:outline-[#caa193] [&_button:focus-visible]:outline-[#caa193]">
    <ul aria-label="WE DO credentials" className="mx-auto flex max-w-7xl snap-x overflow-x-auto divide-x divide-white/10 border-y border-white/10 bg-[#181818] px-4 [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:px-8">
      {credentials.map(([value,long,short])=><li key={value} className="flex min-w-0 shrink-0 basis-[40%] snap-start flex-col justify-center px-4 py-6 sm:basis-[28%]">
        <strong className="font-conthrax text-xs font-normal text-[#caa193] lg:text-sm">{value}</strong>
        <span className="mt-2 text-[11px] lg:hidden">{short}</span><span className="mt-2 hidden text-xs lg:block">{long}</span>
      </li>)}
    </ul>
    <Services/>
    <Projects/>
    <Comparison/>
    <Guide/>
    <Process/>
    <Costs/>
    <Why/>
    <Reviews/>
    <Communities/>
    <Trends/>
    <FAQ/>
    <SiteVisit/>
    <Social/>
    <Block id="renovation-related">
      <Title tag="Related services" title="Related Services: Fit-Out, Interior Design and Joinery" short="Related Services: Fit-Out, Design and Joinery"/>
      <div className="mt-6"><Rail name="Related services" grid="lg:grid-cols-4" width="basis-[65%] sm:basis-[55%]" items={related.map(([title,url,src])=>
        <Link key={url} href={url} className="group block"><Photo src={src}/><h3 className="mt-3 flex justify-between text-white">{title}<span className={accent}>→</span></h3></Link>)}/></div>
    </Block>
  </div>;
}
