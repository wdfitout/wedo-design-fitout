"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaStar } from "react-icons/fa";
import { FiHome, FiClock, FiUsers, FiCheckCircle, FiGrid, FiPlayCircle, FiMapPin, FiFileText, FiAward } from "react-icons/fi";

const visit = "#commercial-consultation";
const whatsapp = "https://wa.me/971588075603";
const maps = "https://www.google.com/maps/search/?api=1&query=X4RG%2B39W+Jebel+Ali+Industrial+1+Dubai";
const site = {
  instagram: "https://www.instagram.com/we.do.uae/",
  google: "https://www.google.com/maps/search/?api=1&query=WE+DO+Interior+Design+Fit+Out+Jebel+Ali+Dubai",
  rating: null, reviewCount: null, hours: "", responseTime: "",
  areaMap: "", officeMap: "", teamPhoto: "", factoryPhoto: "",
};
const clients = ["L3RN", "Start Tech", "SNS", "Meby Tourism"];
const filters = ["All", "Offices", "Restaurants & Cafes", "Retail & Boutiques", "Clinics & Salons"];
// Optional: size ("2,500 sq ft"), video (MP4 path). sector is the filter index.
const projects = [
  {title:"Dubai Knowledge Park Office Fit Out",area:"Dubai Knowledge Park",sector:1,type:"Office fit-out",img:"/images/commercial-office-reception-interior-design-dubai.webp",href:"/dubai-knowledge-park-office-fit-out"},
  {title:"Dubai Office Interior",area:"Dubai",sector:1,type:"Office",img:"/images/commercial (2).webp",href:"/dubai-office-interior"},
  {title:"Al Wasl Clothing Store",area:"Al Wasl",sector:3,type:"Clothing store",img:"/images/commercial (3).webp",href:"/al-wasl-clothing-store"},
  {title:"Al Safa Real Estate Office",area:"Al Safa",sector:1,type:"Office",img:"/images/commercial (4).webp",href:"/al-safa-real-estate-office"},
  {title:"Business Bay Travel Agency",area:"Business Bay",sector:1,type:"Travel agency",img:"/images/commercial (5).webp",href:"/business-bay-travel-agency"},
  {title:"Business Bay Modern Restaurant",area:"Business Bay",sector:2,type:"Restaurant",img:"/images/5rs-2.png",href:"/business-bay-modern-restaurant"},
];
// Add matching shell photos here. Only completed views appear until a pair is ready.
const comparisons = [
  { ...projects[0], before:"", after:projects[0].img, detail:"Dubai Knowledge Park · Office fit-out" },
  { ...projects[2], before:"", after:projects[2].img, detail:"Al Wasl · Retail fit-out" },
];
// Supply an individual reel URL in the final field to enable the play icon.
const reels = projects.slice(0,5).map(p=>[p.title,p.img,""]);
const reasons = [
  [FiClock,"Shorter Closures During Fit-Out","Joinery is produced in our Jebel Ali factory while site work runs, which reduces time on site.","Joinery built off-site, so less time closed."],
  [FiFileText,"A Budget Fixed Before Work Starts","One priced bill of quantities (BOQ) covers design and build before work begins, under a single contract.","One priced BOQ under one contract."],
  [FiCheckCircle,"Dubai Approvals Handled In-House","We submit drawings to your landlord and the relevant authorities, including Dubai Municipality, Civil Defence, DDA, DIFC Authority and Trakhees.","Our approvals team handles authority and landlord submissions."],
  [FiGrid,"Interiors Built Around Your Brand","Design starts from your brand guidelines, and you approve 3D visuals before anything is built.","Review your brand in 3D before work begins."],
];
const sectors = [
  ["Office Interior Design & Fit-Out","/images/x.learning-26.webp","/office-interior-design-dubai","Workplaces planned around headcount, collaboration and growth, from startup offices to headquarters."],
  ["Restaurant Interior Design","/images/ht-5.png","/restaurant-interior-design","Dining rooms, kitchens and bars planned for covers, service flow and Civil Defence approval."],
  ["Cafe Interior Design","/images/nl-2.png","/cafe-interior-design-dubai","Counters, seating and branding for compact units, with a cafe fit-out cost guide."],
  ["Hotel Interior Design","/images/hl-2.png","/hotel-interior-design-dubai","Lobbies, guest rooms and F&B outlets finished to operator standards."],
  ["Clinic Interior Design","/images/cl-3.png","/clinic-interior-design-dubai","Treatment rooms and receptions planned around patient flow and licensing requirements."],
  ["Beauty Salon Interior Design","/images/sl-2.png","/beauty-salon-interior-design-dubai","Stations, wash areas and lighting designed around the client experience."],
  ["Retail & Showroom Interior Design","/images/bt-2.png","/boutique-interior-design-dubai","Shopfronts, fixtures and displays for mall units and street-front stores."],
];
// Replace these detail crops with dedicated macro photographs when available.
const materials = [
  ["Wood & Veneer","Solid timber and veneers, finished in our factory.","/images/living-room-tv-joinery-wall-green-marble-ledge.webp"],
  ["Marble & Stone","Counters, floors and walls, sealed against staining.",projects[0].img],
  ["Heavy-Use Surfaces","Porcelain, vinyl and quartz for high-traffic areas.",projects[2].img],
  ["Ceilings & Acoustics","Panels that cut noise in offices and dining rooms.",projects[1].img],
  ["Lighting","Task, ambient and feature lighting for each zone.",projects[5].img],
];
const areas = ["Downtown Dubai","Business Bay","DIFC","City Walk","JLT","Dubai Design District","Al Quoz","Dubai Internet City","Dubai Media City","Dubai Knowledge Park","Dubai Marina"];
const benefits = [
  [FiUsers,"In-House Design Team","Space planners, interior designers and 3D visualisers work on your project from the first site visit to handover.","In-house designers","/about-us"],
  [FiHome,"Our Own Joinery Factory","Counters, reception desks, panelling and furniture are made in our Dubai factory and checked before they reach site.","Jebel Ali Industrial 1","/joinery-company-dubai"],
  [FiFileText,"In-House Approvals Team","We prepare and submit drawings to Dubai Municipality, Dubai Civil Defence, DDA, DIFC Authority and Trakhees.","DM · DCD · DDA · DIFC","#commercial-areas"],
  [FiCheckCircle,"One Contract, One Responsibility","Design, fit-out, MEP and joinery sit in one contract, so one team answers for the budget and the opening date.","ISO 9001 · 14001 · 45001","/design-build-services-in-dubai"],
];
// Add approved commercial reviews as { name, location, quote }.
const testimonials = [{
  name:"Ghanshyam Nishad", location:"Business Bay · Office",
  quote:"I worked with we do interior design company for my office for out in business bay Dubai. It was a nice experience. I was just looking for a premium for out solution for my office space. From 3D design to execution everythingwas aligned with my vision. For my commercialspace I can see something nicer than before. Highly recommended for interior design."
}];
const faqs = [
  ["What does commercial interior design include in Dubai?","Commercial interior design in Dubai includes space planning, 3D design, authority approvals, fit-out works, MEP, joinery, lighting and furniture. At WE DO, all of these sit under one contract and are delivered by our in-house design, approvals and fit-out teams."],
  ["How much does commercial interior design and fit-out cost in Dubai?","The cost depends on the unit’s size, existing services, intended use and finishes. Share your floor plan and arrange a free site visit for a priced scope."],
  ["How long does a commercial fit-out take?","The programme depends on approvals, site access, material lead times and the work required. We review your opening date at the first consultation and prepare a timeline after the site visit."],
  ["Which approvals does a commercial fit-out need in Dubai?","The route depends on your location, intended use and scope. We check landlord requirements and identify the relevant district, municipal, fire safety and sector approvals for your unit."],
  ["What is the difference between commercial interior design and fit-out?","Design defines the layout, materials, lighting and furniture. Fit-out brings those plans to site through construction, MEP installation, joinery and finishes."],
  ["Can one company handle design and build under one contract?","Yes. WE DO coordinates design, submissions, MEP, fit-out and joinery under one contract with a single point of contact."],
  ["Do you work in free zones such as DMCC, DIFC and Dubai Design District?","Yes. Our team checks the district’s fit-out process and coordinates the submissions with the relevant authority and landlord."],
  ["How do I choose a commercial interior design company in Dubai?","Ask to see completed projects in your sector. Compare itemized scopes, exclusions, approval responsibilities, delivery schedules and who will supervise the work on site."],
];
const related = [
  ["Interior Fit-Out","/fit-out-company-dubai",projects[0].img],
  ["Design & Build","/design-build-services-in-dubai",projects[1].img],
  ["Joinery & Manufacturing","/joinery-company-dubai",materials[0][2]],
  ["Office Renovation","/office-renovation-dubai",projects[3].img],
];
const box = "rounded-lg border border-white/10 bg-[#181818]";
const label = "font-conthrax text-[10px] uppercase tracking-[0.15em] text-[#caa193] leading-relaxed";
const heading = "font-conthrax text-[15px] sm:text-xl xl:text-2xl uppercase tracking-wide text-white leading-relaxed";
const sub = "font-conthrax text-[11px] sm:text-xs uppercase tracking-wide text-white leading-relaxed";
const accent = "text-[#caa193] hover:text-white transition-colors";
const btn = " min-h-[46px] items-center justify-center gap-2 rounded-sm border px-5 py-3 text-center text-[13px] transition-colors";
const solid = btn+" inline-flex border-[#caa193] bg-[#caa193] text-[#121212] font-semibold hover:bg-white hover:border-white";
const outline = btn+" inline-flex border-white/30 text-white hover:border-[#caa193] hover:text-[#caa193]";
const split = "grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12";

function Block({id,children}) {
  return <section id={id} style={id==="commercial-projects"?{backgroundImage:"url(/images/p-bg.webp)"}:undefined} className="bg-cover bg-center bg-no-repeat scroll-mt-24 py-9 lg:py-16 odd:bg-black even:bg-[#121212]">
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

function GoogleLink(){
  return <a className={accent} href={site.google} target="_blank" rel="noopener noreferrer">
    {site.rating!=null&&<><FaStar className="mr-1 inline"/>{site.rating} · </>}
    {site.reviewCount!=null?site.reviewCount+" ":""}Google reviews →
  </a>;
}
function Trust(){
  return <section aria-label="Commercial credentials" className="bg-[#121212]">
    <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
        <p className={label}>Trusted by</p>
        <ul className="grid flex-1 grid-cols-2 gap-3 text-center text-sm font-semibold text-white/80 sm:flex sm:justify-around">{clients.map(c=><li key={c}>{c}</li>)}</ul>
      </div>
      <div className="grid grid-cols-2 gap-5 pt-5 text-xs lg:grid-cols-4">
        <div className="flex items-center"><GoogleLink/></div>
        <Link href="/ii-primo-penthouse" className={accent}><FiAward className="mr-1 inline"/>Luxury Lifestyle Awards<span className="block text-gray-300">Winner 2026 →</span></Link>
        <p><strong className="block text-white">ISO ×3 certified</strong>9001 · 14001 · 45001</p>
        <p><strong className="block text-white">DED-registered since 2015</strong>250+ projects delivered</p>
      </div>
    </div>
  </section>;
}
function Audience(){
  return <Block id="commercial-overview">
    <div className={split+" mb-6"}>
      <Title tag="Who it’s for" title="Commercial Interior Design Built Around How Your Business Works"/>
      <p className="hidden lg:block">Commercial interior design in Dubai covers space planning, 3D design, approvals, fit-out and furniture. A commercial fit-out has to open on a fixed date, pass Dubai Municipality and Civil Defence inspections and withstand heavy daily use. WE DO designs, builds and furnishes it with its own teams.</p>
    </div>
    <Rail name="Business benefits" grid="lg:grid-cols-4" width="basis-[70%] sm:basis-[55%]" items={reasons.map(([Icon,title,text,short])=>
      <article key={title} className={box+" flex h-full flex-col gap-3 p-5"}><Icon className="text-2xl text-[#caa193]"/><h3 className={sub}>{title}</h3><p className="lg:hidden">{short}</p><p className="hidden lg:block">{text}</p></article>)}/>
  </Block>;
}
function Banner({similar=false}){
  return <div className={box+" mt-7 flex flex-col justify-between gap-5 p-5 lg:flex-row lg:items-center lg:p-7"}>
    <div><h3 className={sub}>{similar?"Planning a similar space?":"Get a detailed quote for your space"}</h3>
      <p className="mt-2">{similar?"Tell us your sector and size, and we’ll show you comparable projects and a realistic timeline.":"Share your floor plan and we’ll send a priced scope and timeline after a free site visit."}</p></div>
    <div className="flex shrink-0 flex-col gap-3 sm:flex-row"><a href={visit} className={solid}>{similar?"Book a Consultation":"Get a Detailed Quote"}</a>
      {similar&&<a href={whatsapp} className={btn+" inline-flex border-[#97c38d] text-white"}><FaWhatsapp className="text-[#97c38d]"/>Chat on WhatsApp</a>}</div>
  </div>;
}
function Projects(){
  const [filter,setFilter]=useState(0);
  const list=projects.filter(p=>!filter||p.sector===filter);
  return <Block id="commercial-projects">
    <div id="projects" className="flex scroll-mt-24 items-end justify-between">
      <Title tag="Our commercial work" title="Commercial Interior Design Projects in Dubai">Offices, restaurants, retail stores and clinics in Business Bay, DIFC and Downtown Dubai.<span className="hidden lg:inline"> Filter by sector to find a space like yours.</span></Title>
      <Link href="/gallery" className="hidden lg:block"><span className={outline}>View All Projects</span></Link>
    </div>
    <Choices names={filters} value={filter} name="Filter commercial projects" onChange={setFilter}/>
    {list.length?<Rail key={filter} name="Commercial projects" grid="lg:grid-cols-3 lg:gap-y-8" items={list.map(p=>
      <article key={p.href}>
        <div className="relative">
          {p.video?<video controls playsInline preload="none" poster={p.img} src={p.video} className="aspect-[4/5] w-full rounded-md object-cover lg:aspect-square"/>:
          <Link href={p.href} className="group block"><Photo shape="aspect-[4/5] lg:aspect-square" src={p.img} alt={p.title}/></Link>}
          <span className="pointer-events-none absolute right-3 top-3 rounded-sm bg-black/75 px-2 py-1 text-[10px] uppercase tracking-wide">{["","Office","F&B","Retail","Clinic / Salon"][p.sector]}</span>
        </div>
        <Link href={p.href} className="mt-3 flex justify-between gap-2 text-white hover:text-[#caa193]"><h3>{p.title}</h3><span className="hidden shrink-0 text-xs text-[#caa193] lg:inline">View project →</span></Link>
        <p className="mt-1 text-xs text-white/60">{[p.area,p.type,p.size].filter(Boolean).join(" · ")}</p>
      </article>)}/>:
      <div className={box+" p-6"}>Looking for examples in {filters[filter]}? <a href={whatsapp+"?text="+encodeURIComponent("Please share examples of your work in "+filters[filter])} className={accent}>Request projects on WhatsApp →</a></div>}
    <Link href="/gallery" className="mt-3 block lg:hidden"><span className={outline+" w-full"}>View All Projects</span></Link>
    <Banner similar/>
  </Block>;
}
function Sectors(){
  const cards=sectors.map(([title,img,url,text])=>
    <Link href={url} key={url} className="group flex h-full flex-col gap-3">
      <Photo src={img} alt={title} sizes="(min-width:1024px) 24vw, 74vw"/>
      <h3 className={sub}>{title}</h3><p>{text}</p><span className={accent+" mt-auto"}>Explore →</span>
    </Link>);
  return <Block id="commercial-services">
    <Title tag="Sectors we design for" title="Commercial Interior Design and Fit-Out by Sector">
      <span className="hidden lg:block">Each commercial sector in Dubai has its own approvals, layout rules and materials. We plan restaurant ventilation, clinic layouts, office workstations and data cabling around the needs of each business.</span>
      <span className="lg:hidden">Choose your sector to see projects and answers written for your business.</span>
    </Title>
    <div className="mt-7 hidden grid-cols-4 gap-x-5 gap-y-9 lg:grid">
      {cards}
      <a href={visit} className="flex flex-col justify-end gap-4 rounded-md bg-[#caa193] p-6 text-[#121212] hover:bg-white">
        <FiUsers className="mb-auto text-2xl"/><h3 className="font-conthrax text-xs uppercase">Not sure which fits your business?</h3>
        Talk to a designer about your space. The first consultation is free.<strong>Talk to a designer →</strong>
      </a>
    </div>
    <div className="mt-4 lg:hidden"><Rail name="Commercial sectors" width="basis-[72%] sm:basis-[55%]" items={cards}/><a href={visit} className={solid+" mt-3 w-full"}>Not sure? Talk to a designer</a></div>
  </Block>;
}
function Materials(){
  return <Block id="commercial-materials">
    <Title tag="Materials & finishes" title="Commercial-Grade Materials and Finishes"/>
    <p className="mt-4 hidden max-w-2xl lg:block">We choose materials for wear, fire safety and cleaning as well as appearance. Each finish is specified for its daily load and the project’s fire safety requirements.</p>
    <div className="mt-6">
      <Rail name="Materials" width="basis-[60%] sm:basis-[54%]" grid="lg:grid-cols-5" items={materials.map(([title,desc,img])=>
        <article key={title}><Photo src={img} shape="aspect-[5/4]" sizes="(min-width:1024px) 20vw,60vw"/>
          <h3 className={sub+" mb-2 mt-4"}>{title}</h3><p className="text-xs leading-relaxed">{desc}</p>
        </article>)}/>
    </div>
    <Link href="/joinery-company-dubai" className={box+" group relative mt-6 grid min-h-64 overflow-hidden lg:grid-cols-2"}>
      <div className="absolute inset-0 lg:static lg:order-last lg:relative">
        <Image fill src={site.factoryPhoto||projects[0].img} alt={site.factoryPhoto?"WE DO joinery factory in Jebel Ali":"Commercial reception interior"} sizes="(min-width:1024px) 50vw,100vw" className="object-cover"/>
      </div>
      <div className="relative flex flex-col justify-end gap-4 bg-gradient-to-t from-black via-black/75 to-transparent p-6 lg:justify-center lg:bg-none lg:p-9">
        <p className={label}>Made in our own factory</p>
        <h3 className={sub+" max-w-sm"}><span className="lg:hidden">Counters, panelling and furniture built by our own joiners</span><span className="hidden lg:inline">Counters, reception desks and furniture made in our Jebel Ali Industrial 1 factory</span></h3>
        <span className={accent}>See the factory →</span>
      </div>
    </Link>
  </Block>;
}
function Districts(){
  return <Block id="commercial-areas"><div className={split}>
    <div className="lg:order-last">
      <Title tag="Where we work" title="Commercial Fit-Out Across Dubai’s Business Districts">
        <span className="hidden lg:inline">Each business district in Dubai has its own fit-out authority, from DIFC Authority in DIFC to the Dubai Development Authority in Dubai Design District and DMCC in JLT. Our approvals team submits to each one directly.</span>
        <span className="lg:hidden">Each district has its own fit-out authority. We submit to each one directly.</span>
      </Title>
      <ul className="mt-6 flex flex-wrap gap-2">{areas.map(area=><li key={area} className="rounded-full border border-white/20 px-3 py-2 text-xs">{area}</li>)}</ul>
    </div>
    {site.areaMap?<Photo src={site.areaMap} alt="Dubai commercial service areas"/>:
      <div className={box+" overflow-hidden"}>
        <svg viewBox="0 0 500 310" role="img" aria-label="Schematic of Dubai business districts served by WE DO" className="w-full">
          <path fill="#caa193" opacity=".08" d="M0 0H500L370 40 265 95 210 113 180 145 120 170 0 263Z"/>
          <g fill="none" stroke="#caa193" strokeWidth="1" opacity=".45">
            <path d="M0 263L120 170 180 145 210 113 265 95 370 40 500 0M0 292L175 166 360 74 500 32M66 310L220 209 390 133 500 106M144 310L300 250 500 180M110 310L159 179 108 109M320 310L273 186 250 126M462 310L410 126 382 68"/>
          </g>
          {[[383,93],[361,114],[408,71],[355,72],[105,242],[421,115],[276,162],[161,176],[135,199],[181,159],[84,221]].map(([x,y],i)=>
            <g key={i}><title>{areas[i]}</title><circle cx={x} cy={y} r="10" fill="#a0624d" opacity=".3"/><circle cx={x} cy={y} r="4" fill="#caa193"/></g>)}
          <g fill="#ddd" fontSize="13" className="font-play"><text x="420" y="67">DIFC</text><text x="302" y="140">Business Bay</text><text x="16" y="201">Dubai Marina</text><text x="268" y="187">Al Quoz</text></g>
        </svg>
        <p className="px-5 pb-4 text-xs text-white/60">Dubai business districts · Illustrative map</p>
      </div>}
  </div></Block>;
}
function Comparison() {
  const [which,select]=useState(0);
  const [position,setPosition]=useState(50);
  const p=comparisons[which];
  const ready=Boolean(p.before&&p.after);
  return <Block id="commercial-comparison">
    <div className="flex flex-col justify-between lg:flex-row lg:items-end">
      <Title tag={ready?"Before & After":"Inside our projects"} title={ready?"Before and After: Commercial Fit-Outs in Dubai":"Completed commercial interiors in Dubai"}>
        {ready?<><span className="hidden lg:inline">A commercial fit-out usually starts from a shell-and-core unit, with bare concrete, exposed services and no ceiling. See the same space at landlord handover and on opening day. </span>Drag the handle to compare.</>:"Select a project to see the finished space."}
      </Title>
      <Choices name="Choose commercial project" names={comparisons.map((_,i)=>"Project "+(i+1))} value={which} onChange={i=>{select(i);setPosition(50);}}/>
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
function Why() {
  return <Block id="commercial-team">
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
      <div><Title tag="Why WE DO" title="Why Choose WE DO as Your Commercial Interior Design Company in Dubai" short="Why Choose WE DO for Commercial Interior Design">
        We keep design, manufacturing, approvals and build in one team, so the space you approve is the space that opens.<span className="hidden lg:inline"> DED-registered since 2015, with 250+ projects delivered and ISO 9001, 14001 and 45001 certifications.</span>
      </Title><Photo shape="mt-5 aspect-[16/9]" src={site.teamPhoto||projects[3].img} alt={site.teamPhoto?"WE DO team":"Al Safa Real Estate Office"}/></div>
      <Rail name="Why WE DO" grid="lg:grid-cols-2" items={benefits.map(([Icon,title,body,foot,url])=>
        <Link href={url} key={title} className={box+" flex h-full flex-col gap-3 p-5 hover:border-[#caa193]"}><Icon className="text-2xl text-[#caa193]"/><h3 className={sub}>{title}</h3><p className="flex-1">{body}</p><p className="border-t border-white/10 pt-3 text-xs text-[#caa193]">{foot}</p></Link>)}/>
    </div><Banner/>
  </Block>;
}
function Reviews() {
  return <Block id="commercial-reviews">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><Title tag="Client reviews" title="Commercial Client Reviews"/>
      <GoogleLink/>
    </div>
    <Rail name="Client reviews" width={testimonials.length===1?"basis-full":"basis-[85%]"} grid={testimonials.length===1?"lg:grid-cols-1":testimonials.length===2?"lg:grid-cols-2":"lg:grid-cols-3"} items={testimonials.map(t=>
      <figure key={t.name} className={box+" flex h-full flex-col p-6"}>
        <span aria-hidden="true" className="text-4xl text-[#caa193]">“</span><blockquote className="flex-1">{t.quote}</blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#caa193]/10 text-[#caa193]">{t.name.split(" ").map(w=>w[0]).join("")}</span>
          <div><p className="text-white">{t.name}</p><p className="text-xs text-white/60">{t.location}</p></div>
        </figcaption>
      </figure>)}/>
  </Block>;
}
function FAQ(){
  const [open,set]=useState(0);
  return <Block id="commercial-faq"><div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-x-14">
    <Title tag="FAQ" title="Commercial Interior Design in Dubai: Frequently Asked Questions" short="Commercial Interior Design FAQ"/>
    <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1">
      {faqs.map(([q,a],i)=><div key={q} className="border-b border-white/15">
        <h3><button type="button" onClick={()=>set(open===i?-1:i)} aria-expanded={open===i} aria-controls={"commercial-answer-"+i} className={"flex w-full items-center justify-between gap-4 py-4 text-left text-sm sm:text-base "+(open===i?"text-[#caa193]":"text-white")}>{q}<span aria-hidden="true">{open===i?"−":"+"}</span></button></h3>
        <p hidden={open!==i} id={"commercial-answer-"+i} className="pb-5">{a}</p>
      </div>)}
    </div>
    <aside className={box+" self-start p-5"}><p>Didn’t find your answer? Send your question and a designer will reply.</p><a href={whatsapp} className={btn+" inline-flex mt-4 w-full border-[#97c38d] text-white"}><FaWhatsapp className="text-[#97c38d]"/>Ask us on WhatsApp</a></aside>
  </div></Block>;
}

const fields=[
  ["Full name","text",true,"name"],
  ["Mobile number","tel",true,"tel"],
  ["Email","email",false,"email"],
  ["Business type",["Office","Restaurant","Cafe","Retail","Showroom","Hotel","Clinic","Beauty salon","Other"],true],
  ["Approximate size (sq ft)","text"],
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
    window.location.assign(whatsapp+"?text="+encodeURIComponent(["Hello WE DO, I’d like to request a free commercial interior design consultation.",...lines].join("\n")));
  }
  const field="mt-2 block min-h-11 w-full rounded-sm border border-white/20 bg-[#191919] p-3 text-base text-white focus:border-[#caa193] lg:text-sm";
  return <Block id="commercial-consultation">
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
      <div><Title tag="Start your project" title="Book a Free Commercial Interior Design Consultation" short="Book a Free Consultation">
        <span className="hidden lg:inline">Tell us your business type, size, area and start date. A designer will call you to discuss the layout, timeline and budget. The first consultation and site visit are free.</span>
        <span className="lg:hidden">A designer will call you. The first consultation and site visit are free.</span>
      </Title>
      <form onSubmit={send} className="mt-6 grid gap-4 sm:grid-cols-2">
        {fields.map(([name,type,required,auto])=><label key={name} className="block min-w-0 text-xs">{name}{required?" *":""}
          {Array.isArray(type)?<select className={field} name={name} required={required} defaultValue="">
            <option value="">Select</option>{type.map(v=><option key={v}>{v}</option>)}
          </select>:<input className={field} name={name} type={type} autoComplete={auto} required={required} maxLength={type==="tel"?25:120} pattern={type==="text"?".*\\S.*":undefined} list={name==="Area"?"commercial-districts":undefined} onInput={e=>e.currentTarget.setCustomValidity("")}/>}
        </label>)}
        <datalist id="commercial-districts">{areas.map(a=><option key={a} value={a}/>)}</datalist>
        <label className="block text-xs sm:col-span-2">Tell us about your space (optional)<textarea name="Space details" maxLength={600} rows={3} className={field}/></label>
        <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" name="Contact me on WhatsApp" value="Yes" className="h-4 w-4 accent-[#caa193]"/>Contact me on WhatsApp</label>
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
          <button type="submit" className={solid+" shrink-0"}>Book My Free Consultation</button>
          <p className="text-xs text-gray-300">Opens WhatsApp with your details. Send the message to request your consultation. {site.responseTime}</p>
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
  return <Block id="commercial-instagram">
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
      <Title tag="Follow us" title="Follow WE DO on Instagram">Site walkthroughs, fit-out progress and finished commercial spaces, filmed by our team on site.</Title>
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


export default function CommercialProjects(){
  return <div className="bg-black font-play text-[12px] leading-relaxed text-gray-300 sm:text-sm [&_a:focus-visible]:outline-[#caa193] [&_button:focus-visible]:outline-[#caa193]">
    <Trust/>
    <Audience/>
    <Projects/>
    <Sectors/>
    <Comparison/>
    <Materials/>
    <Districts/>
    <Why/>
    <Reviews/>
    <FAQ/>
    <SiteVisit/>
    <Social/>
    <Block id="commercial-related">
      <Title tag="Related services" title="Related Services: Fit-Out, Design and Build, Joinery"/>
      <div className="mt-6"><Rail name="Related services" grid="lg:grid-cols-4" width="basis-[65%] sm:basis-[55%]" items={related.map(([title,url,src])=>
        <Link key={url} href={url} className="group block"><Photo src={src}/><h3 className="mt-3 flex justify-between text-white">{title}<span className={accent}>→</span></h3></Link>)}/></div>
    </Block>
  </div>;
}
