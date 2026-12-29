
{
const D=window.ADEL,$=i=>document.getElementById(i),KEY='adel-v1';
/* matières : chacune se remplit avec son fichier matiere-<nom>.js, sans toucher à ce code */
const MAT={m_constitutionnel:['Droit constitutionnel','l1','constitutionnel'],m_organisation:['Organisation judiciaire','l1','organisation'],m_histoire:['Histoire du droit','l1','histoire'],m_personnes:['Droit des personnes','l1','personnes'],m_famille:['Droit de la famille','l1','famille'],m_politique:['Système politique sénégalais','l1','politique'],m_responsabilite:['Responsabilité civile','l2','responsabilite'],m_administratif1:['Droit administratif, semestre 1','l2','administratif1'],m_administratif2:['Droit administratif, semestre 2','l2','administratif2'],m_biens:['Droit des biens','l2','biens'],m_communautaire:['Droit communautaire','l2','communautaire'],m_penal:['Droit pénal','l2','penal'],m_procedure:['Procédure pénale','l2','procedure'],m_finances1:['Finances publiques, semestre 1','l2','finances1'],m_finances2:['Finances publiques, semestre 2','l2','finances2'],m_relations:['Relations internationales et science politique','l2','relations'],m_orgadmin:['Organisation administrative','l2','orgadmin'],m_commercial:['Droit commercial','l3prive','commercial'],m_concurrence:['Droit de la concurrence et de la consommation','l3prive','concurrence'],m_suretes:['Droit des sûretés','l3prive','suretes'],m_collectives:['Procédures collectives (entreprises en difficulté)','l3prive','collectives'],m_societes:['Droit des sociétés','l3prive','societes'],m_proccivile:['Procédure civile','l3prive','proccivile'],m_dip:['Droit international privé','l3prive','dip'],m_arbitrage:['Modes alternatifs de règlement des conflits (MARC)','l3prive','arbitrage'],m_comptable:['Droit comptable','l3prive','comptable'],m_speciaux:['Contrats spéciaux','l3prive','speciaux'],m_penalspecial:['Droit pénal spécial','l3prive','penalspecial'],m_penalaffaires:['Droit pénal des affaires','l3prive','penalaffaires'],m_travail:['Droit du travail','l3prive','travail'],m_fiscal:['Introduction au droit fiscal','l3prive','fiscal'],m_numerique:['Droit du numérique','l3prive','numerique'],m_investissements:['Droit des investissements','l3prive','investissements'],m_assurances:['Droit des assurances','l3prive','assurances'],m_bancaire:['Droit bancaire','l3prive','bancaire'],m_transports:['Droit des transports','l3prive','transports'],m_maritime:['Droit maritime','l3prive','maritime'],m_intellectuelle:['Propriété intellectuelle','l3prive','intellectuelle'],m_successions:['Régimes matrimoniaux et successions','l3prive','successions'],m_international:['Droit international public','l3public','international'],m_humanitaire:['Droit international humanitaire','l3public','humanitaire'],m_construction:['Droit de la construction','l3public','construction'],m_urbanisme:['Droit de l\'urbanisme','l3public','urbanisme'],m_foncier:['Droit foncier','l3public','foncier'],m_administration:['Administration publique','l3public','administration'],m_collectivites:['Droit des collectivités territoriales','l3public','collectivites'],m_electoral:['Droit électoral','l3public','electoral'],m_admbiens:['Droit administratif des biens','l3public','admbiens'],m_finances:['Finances publiques','l3public','finances'],m_contentieux:['Contentieux administratif','l3public','contentieux'],m_marches:['Droit des marchés publics','l3public','marches'],m_environnement:['Droit de l\'environnement','l3public','environnement'],m_extractif:['Droit du secteur extractif','l3public','extractif'],m_libertes:['Libertés publiques','l3public','libertes'],m_sante:['Droit de la santé publique','l3public','sante'],m_fonction:['Droit de la fonction publique','l3public','fonction']};
for(const k in MAT)D[k]=Object.assign({titre:MAT[k][0],chapeau:'',fiches:[],cartes:[],quiz:[],cas:null,carte:null},window.MATIERE?.[MAT[k][2]]);
if(window.MATIERE?.intro)D.intro=Object.assign({},D.intro,window.MATIERE.intro);
if(Array.isArray(window.MATIERE?.methode))D.methode=window.MATIERE.methode;
if(window.MATIERE?.contrats&&D.contrats){
  const mc=window.MATIERE.contrats,base=D.contrats,nk=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
  const fMap=new Map((base.fiches||[]).map(x=>[nk(x.t),x]));
  for(const x of (mc.fiches||[])){const k=nk(x.t);if(!fMap.has(k)){base.fiches.push(x);fMap.set(k,x)}else if(x.f&&!fMap.get(k).f){fMap.get(k).f=x.f}}
  const cSet=new Set((base.cartes||[]).map(x=>nk(x[1])));
  for(const x of (mc.cartes||[])){const k=nk(x[1]);if(!cSet.has(k)){base.cartes.push(x);cSet.add(k)}}
  const qSet=new Set((base.quiz||[]).map(x=>nk(x[0])));
  for(const x of (mc.quiz||[])){const k=nk(x[0]);if(!qSet.has(k)){base.quiz.push(x);qSet.add(k)}}
  const casBase=Array.isArray(base.cas_pratiques)&&base.cas_pratiques.length?[...base.cas_pratiques]:(base.cas?[base.cas]:[]);
  const casNew=Array.isArray(mc.cas_pratiques)&&mc.cas_pratiques.length?mc.cas_pratiques:(mc.cas?[mc.cas]:[]);
  const casSet=new Set(casBase.map(x=>nk(x.titre)));
  for(const x of casNew){const k=nk(x.titre);if(x&&!casSet.has(k)){casBase.push(x);casSet.add(k)}}
  if(casBase.length){base.cas_pratiques=casBase;base.cas=base.cas||casBase[0]}
  if(!base.carte&&mc.carte)base.carte=mc.carte;
  if(!base.chapeau&&mc.chapeau)base.chapeau=mc.chapeau;
}
D.bientot={l1:[],l2:[]};
const L3={l3prive:['Licence 3 et Master, droit privé','Droit des affaires, droit du travail, droit fiscal et les autres matières du privé.'],l3public:['Licence 3 et Master, droit public','Droit international, droit foncier, administration et les autres matières du public.']};
const matsDe=l=>Object.keys(MAT).filter(k=>MAT[k][1]===l),plein=(k,t)=>{const x=D[k][t];return Array.isArray(x)&&t!=='carte'?x.length>0:!!x};
let S={su:{},best:{},q:{}};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(err){console.warn('ADeL',err)}
S.q||={};const clq=(x,mat=m)=>{let h=5381;for(const c of mat+x.q)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(err){console.warn('ADeL',err)}};
const IC={"fiches": "<path d=\"M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M14 2v5h5M8 11.500h7M8 15h7M8 18.500h4\"/>", "cartes": "<rect x=\"7\" y=\"3\" width=\"14\" height=\"11\" rx=\"2\" fill=\"currentColor\" fill-opacity=\".28\"/><rect x=\"3\" y=\"9\" width=\"14\" height=\"12\" rx=\"2\" fill=\"var(--t,#0000)\"/><path d=\"M7 15l2.200 2.200L13 13.500\"/>", "quiz": "<path d=\"M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M9.600 7.600a2.400 2.400 0 1 1 3.400 2.200c-.7.300-1 .7-1 1.400M12 13.900h.01\"/>", "balance": "<path d=\"M5 7l-3 7a3.200 3.200 0 0 0 6 0zM19 7l-3 7a3.200 3.200 0 0 0 6 0z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M12 3v18M7.500 21h9M4 7h16\"/>", "carte": "<circle cx=\"12\" cy=\"5\" r=\"3\" fill=\"currentColor\" fill-opacity=\".28\"/><circle cx=\"4.500\" cy=\"18.500\" r=\"2.500\" fill=\"currentColor\" fill-opacity=\".28\"/><circle cx=\"12\" cy=\"18.500\" r=\"2.500\" fill=\"currentColor\" fill-opacity=\".28\"/><circle cx=\"19.500\" cy=\"18.500\" r=\"2.500\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M12 8v8M4.500 16v-4h15v4\"/>", "plume": "<path d=\"M4 20l1-5L16 4l4 4L9 19z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M13.500 6.500l4 4M13 21h8\"/>", "cle": "<circle cx=\"7.500\" cy=\"15.500\" r=\"4.500\"/><path d=\"M11 12l9-9M16 7l3 3\"/>", "ok": "<path d=\"M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500L15.500 10\"/>", "un": "<path d=\"M9 8l3.500-2.500V18M9 18h7\"/>", "deux": "<path d=\"M8.500 9a3.500 3.500 0 1 1 6.500 2c-1 1.700-4 4-6.500 7H16\"/>", "code": "<path d=\"M6 2h13v20H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M8 2v20M12 7h4M12 11h4\"/>", "journal": "<path d=\"M3 4h14v17H5a2 2 0 0 1-2-2z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M17 9h4v10a2 2 0 0 1-2 2H5M6.500 8h7M6.500 12h7M6.500 16h4\"/>", "monde": "<circle cx=\"12\" cy=\"12\" r=\"9.500\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M2.500 12h19M12 2.500c5 5 5 14 0 19-5-5-5-14 0-19z\"/>", "loupe": "<circle cx=\"10.500\" cy=\"10.500\" r=\"6.500\"/><path d=\"M15.500 15.500L21 21\"/>", "livres": "<path d=\"M3 4h5v17H3z\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"M8 7h5v14H8zM14.200 6.200l4.600-1.300 3.400 14.500-4.600 1.300z\"/>"};const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const YX={ok:"<g class=\"yeux\"><circle cx=\"83\" cy=\"92\" r=\"3.600\" fill=\"#14121F\"/><circle cx=\"117\" cy=\"92\" r=\"3.600\" fill=\"#14121F\"/></g>",clin:"<circle cx=\"83\" cy=\"92\" r=\"3.600\" fill=\"#14121F\"/><path fill=\"none\" stroke=\"#14121F\" stroke-width=\"3.500\" stroke-linecap=\"round\" d=\"M111 93Q117 88 123 93\"/>",bravo:"<path fill=\"none\" stroke=\"#14121F\" stroke-width=\"3.500\" stroke-linecap=\"round\" d=\"M77 94Q83 87 89 94M111 94Q117 87 123 94\"/>",hmm:"<circle cx=\"85\" cy=\"89\" r=\"3.600\" fill=\"#14121F\"/><circle cx=\"119\" cy=\"89\" r=\"3.600\" fill=\"#14121F\"/>"};
const BC={ok:'M88 114Q100 123 112 114',clin:'M88 114Q100 123 112 114',bravo:'M86 112Q100 128 114 112',hmm:'M91 118Q98 114 109 117'};
const PF="<path fill=\"#14121F\" d=\"M14 200C16 160 44 146 76 140H124C156 146 184 160 186 200Z\"/><path fill=\"#7A4A2B\" d=\"M82 118H118V146L100 160 82 146Z\"/><path fill=\"#5E3720\" d=\"M82 126C92 137 108 137 118 126V132C108 143 92 143 82 132Z\"/><path fill=\"#FFFFFF\" d=\"M91 156H99V200H84ZM101 156H109L116 200H101Z\"/><path fill=\"#FFFFFF\" d=\"M80 138L100 156 92 164 72 146Z\"/><path fill=\"#FFFFFF\" d=\"M120 138L100 156 108 164 128 146Z\"/><path fill=\"#DB1420\" d=\"M150 149L134 143 138 200H158Z\"/><circle cx=\"63\" cy=\"92\" r=\"9\" fill=\"#7A4A2B\"/><circle cx=\"137\" cy=\"92\" r=\"9\" fill=\"#7A4A2B\"/><path fill=\"#7A4A2B\" d=\"M64 62H136V94C136 118 120 134 100 134S64 118 64 94Z\"/><path fill=\"#14121F\" d=\"M62 84V56H138V84H134C133 74 130 70 126 68H74C70 70 67 74 66 84Z\"/><g fill=\"none\" stroke=\"#14121F\" stroke-width=\"4.500\"><circle cx=\"83\" cy=\"92\" r=\"12\"/><circle cx=\"117\" cy=\"92\" r=\"12\"/><path d=\"M95 91Q100 87 105 91\"/></g>@Y@B<path fill=\"#14121F\" d=\"M100 14L176 42 100 70 24 42Z\"/><g class=\"gland\"><path fill=\"none\" stroke=\"#DB1420\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M100 42L160 48V78\"/><path fill=\"#DB1420\" d=\"M154 76H166L169 98H151Z\"/></g>";
const prof=e=>`<svg class="prf" viewBox="10 10 180 190" aria-hidden="true">${PF.replace('@Y',YX[e]).replace('@B',`<path fill="none" stroke="#3A1E10" stroke-width="4" stroke-linecap="round" d="${BC[e]}"/>`)}</svg>`;

/* scenes des hauts de page */
const SC=(()=>{const K='#14121f',R='#e0202c',Y='#ffe600',
re=(x,y,w,h,f,q='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${q}/>`,
di=(x=285,y=162,q=138)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${Y}"/>`,
pr=(e,x=178,y=72,w=216)=>prof(e).replace('<svg class="prf"',`<svg x="${x}" y="${y}" width="${w}" height="${w*190/180}"`),
tx=(x,y,t,z,f,q='')=>`<text x="${x}" y="${y}" font-family="Archivo,sans-serif" font-weight="800" font-size="${z}" fill="${f}" ${q}>${t}</text>`,
li=(x,y,l,h=6,f='#14121f33')=>l.map((w,i)=>re(x,y+i*(h+8),w,h,f,'rx="3"')).join(''),
do1=(x,w,h,f,t,g='#fff')=>re(x,300-h,w,h,f,'rx="4"')+re(x,300-h+16,w,5,g)+re(x,300-30,w,5,g)+`<g transform="translate(${x+w/2+7} ${300-42}) rotate(-90)">${tx(0,0,t,19,g)}</g>`,
pile=(x,y,l)=>l.map(([w,f,t,g,d],i)=>{const yy=y-34*(i+1);return re(x+d,yy,w,32,f,'rx="4"')+re(x+d+12,yy,5,32,g)+tx(x+d+24,yy+22,t,16.5,g)}).join(''),
cra=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${re(0,0,20,118,R)}${re(0,0,7,118,'#ff6b5e')}${re(0,-14,20,14,'#fff')}${re(0,-28,20,15,'#ff9db0','rx="5"')}<path d="M0 118H20L10 146Z" fill="#f3c9a0"/><path d="M6 135H14L10 146Z" fill="${K}"/></g>`,
bal=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M75 8V196M35 200H115M10 48L140 30"/><path d="M10 48L-14 112M10 48L34 112M140 30L116 94M140 30L164 94" stroke-width="4"/><path d="M-18 112H38Q34 138 10 138T-18 112Z" fill="${R}" stroke="none"/><path d="M112 94H168Q164 120 140 120T112 94Z" fill="${R}" stroke="none"/><circle cx="75" cy="6" r="9" fill="#fff" stroke="none"/></g>`,
pap=(x,y,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})">${re(0,0,132,172,'#fff','rx="6"')}${c}</g>`,
S={cours:()=>di()+pile(0,300,[[186,'#0a7049','COCC','#fff',0],[172,R,'CONSTITUTION','#fff',4],[172,'#fff','FAMILLE',K,-2]])+`<g class="vole">${cra(424,96,18)}</g>`+pr('ok'),
biblio:()=>[[0,44,206,R,'CODE PÉNAL'],[48,38,176,'#fff','COCC',K],[90,46,232,Y,'CONSTITUTION',K],[140,36,196,'#ff8a3d','PROCÉDURE',K],[180,44,246,'#1f4fd0','FAMILLE'],[228,40,214,'#fff','',K],[272,46,262,R,'OHADA'],[322,36,226,'#8fd6b4','',K],[362,46,250,Y,'SOCIÉTÉS',K],[412,38,204,'#ff8a3d','TRAITÉ',K]].map(z=>do1(z[0],z[1],z[2],z[3],z[4],z[5])).join('')+pr('clin',196,92,197),
ressources:()=>di()+`<g class="vole">${pap(14,54,-9,re(0,0,132,34,'#1f4fd0','rx="6"')+tx(12,24,'FICHE',18,'#fff')+li(14,52,[100,84,96,60,92,70]))}</g><g class="vole b"><g transform="translate(378 20) rotate(11)">${re(0,0,92,92,'#fff','rx="16"')}${tx(23,72,'?',72,'#6d28d9')}</g></g><g class="vole"><g transform="translate(392 168) rotate(-7)">${re(0,0,84,84,'#0a7049','rx="16"')}<path d="M20 44L36 60 64 26" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g></g>`+pr('clin'),
apropos:()=>di()+bal(22,94)+pr('ok',190),
l1:()=>di(330)+tx(-8,298,'L1',185,'#fff','letter-spacing="-12"')+pr('ok',226),
l2:()=>di(332)+tx(-14,298,'L2',185,'#fff','letter-spacing="-12"')+pr('clin',236),
methode:()=>di()+pap(24,104,-7,tx(14,40,'18/20',34,R,'style="font-family:Kalam,cursive"')+`<path d="M12 52Q60 44 112 50" stroke="${R}" stroke-width="4" fill="none" stroke-linecap="round"/>`+li(14,70,[100,88,96,72,94,50]))+`<g class="vole">${cra(424,96,18)}</g>`+pr('ok'),
intro:()=>di()+bal(22,94)+pr('ok',190),
contrats:()=>di()+pap(20,92,-6,tx(14,32,'CONTRAT',22,K)+li(14,48,[100,88,96,72])+`<path d="M14 138q12-26 20-6t18-8 14 4 22-8" stroke="#1f4fd0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="106" cy="134" r="17" fill="${R}"/>`)+pr('clin'),
article:()=>di()+`<g transform="rotate(-5 90 200)">${re(12,84,160,214,R,'rx="8"')}${re(12,84,20,214,'#a30d1b','rx="6"')}${tx(58,218,'§',118,'#fff')}${re(136,84,12,240,Y)}</g>`+pr('ok',196)};
return k=>`<svg class="sc0" viewBox="0 0 470 300" aria-hidden="true">${(S[k]||S.article)()}</svg>`})();
document.querySelectorAll('[data-sc]').forEach(x=>{if(x.dataset.sc)x.innerHTML=SC(x.dataset.sc)});
const sceneDe=v=>{const x=$(v)?.querySelector('[data-sc=""]'),k=document.body.dataset.m;if(x&&x._k!==k){x._k=k;x.innerHTML=SC(k)}const ru=document.querySelector('.ruban'),ft=document.querySelector('footer');if(ru){if(v==='accueil'){document.querySelector('.hero')?.after(ru);ru.hidden=false}else{ru.hidden=true}}if(ft)ft.hidden=(v!=='accueil'&&v!=='apropos')};
IC.maison='<path d="M4 11l8-7 8 7v10H4z" fill="currentColor" fill-opacity=".28"/><path d="M2 12.500L12 4l10 8.500M10 21v-6h4v6"/>';IC.toque='<path d="M12 4l10 5-10 5L2 9z" fill="currentColor" fill-opacity=".28"/><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6"/>';IC.pile='<path d="M12 3l9 5-9 5-9-5z" fill="currentColor" fill-opacity=".28"/><path d="M3 12.500l9 5 9-5M3 17l9 5 9-5"/>';IC.info='<circle cx="12" cy="12" r="9.500" fill="currentColor" fill-opacity=".28"/><path d="M12 11v6M12 7.200h.01"/>';document.querySelectorAll('header nav a').forEach((x,i)=>x.insertAdjacentHTML('afterbegin',ic(['maison','toque','pile','livres','info'][i])));document.querySelectorAll('[data-prof]').forEach(x=>x.innerHTML=prof(x.dataset.prof));document.querySelectorAll('[data-i]').forEach(x=>x.innerHTML=ic(x.dataset.i));
const VC={fiches:'#2456e6',cartes:'#d9048e',quiz:'#7b2ff2',balance:'#00894f',carte:'#0a7ea4',plume:'#d94f00',code:'#d3122a',livres:'#8a5a00',journal:'#d94f00',monde:'#2456e6'};const pas=n=>`<span class="pas viv" style="--t:${VC[n]}">${ic(n)}</span>`;
const TI={'Fiche de cours':'fiches','Fiche de révision':'fiches','Cours complet':'livres','Autre document':'journal','Flashcards':'cartes','Quiz':'quiz','Cas pratique':'balance','Carte mentale':'carte','Méthode':'plume','Texte de loi':'code','Article expliqué':'marque','Décision':'marteau','Article de doctrine':'journal'};IC.marteau='<path d="M13 3l6 6-3.500 3.500-6-6z" fill="currentColor" fill-opacity=".28"/><path d="M12 10l-8.500 8.500M13 21h8"/>';IC.marque='<path d="M3 9h13v6H3z" fill="currentColor" fill-opacity=".28"/><path d="M3 4h18M3 12h13M3 20h11"/>';VC.marteau='#0b6572';VC.marque='#a8650a';const PL={'Fiche de cours':'Fiches de cours','Fiche de révision':'Fiches de révision','Cours complet':'Cours complets','Autre document':'Autres documents','Cas pratique':'Cas pratiques','Carte mentale':'Cartes mentales','Méthode':'Méthodes','Texte de loi':'Textes de loi','Article expliqué':'Articles expliqués','Décision':'Décisions de justice','Article de doctrine':'Articles de doctrine'};const TB={fiches:'fiches',cartes:'cartes',quiz:'quiz',cas:'balance',carte:'carte'};
const TABS=[['fiches','Fiches de cours'],['cartes','Flashcards'],['quiz','Quiz'],['cas','Cas pratique'],['carte','Carte mentale']];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let m='intro',tab='fiches',fc,qz,vus=1;

const N=[['1re condition : la faute',"Un manquement à une obligation préexistante, quelle qu'en soit la nature (art. 119)."],['2e condition : le lien de causalité',"Le dommage doit découler de la faute. La force majeure ou la faute de la victime peuvent rompre ou atténuer ce lien (art. 128 et 129)."],['3e condition : le dommage',"Matériel ou moral (art. 124), il doit toujours être certain et direct (art. 125)."]];
(()=>{
  const leaf=$('hero-leaf'),refEl=$('hero-ref'),artEl=$('hero-art'),noteEl=$('note'),dotsEl=$('hero-dots');
  if(!leaf||!artEl||!noteEl)return;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const base={r:'Code des obligations civiles et commerciales, article 118',html:'Est responsable celui qui par <button aria-pressed="true" data-n="0">sa faute</button> <button aria-pressed="false" data-n="1">cause</button> <button aria-pressed="false" data-n="2">un dommage</button> à autrui.',notes:N};
  const pool=[base];
  try{
    (D.expliques||[]).filter(z=>z&&z.t&&z.x?.length>=2&&z.t.length<=170&&!(z.c==='cocc'&&String(z.n)==='118')).slice(0,2).forEach(z=>{
      let i=0;
      const html=E(z.t).replace(/\n/g,' ').replace(/\[(.+?)\]/g,(_,t)=>`<button aria-pressed="${!i}" data-n="${i++}">${t}</button>`);
      if(i>=2)pool.push({r:z.r,html,notes:z.x.slice(0,i).map(q=>[q[0],q[1]])});
    });
  }catch(err){console.warn('ADeL',err)}
  let ai=0,hi=0,paused=false;
  const paintDots=()=>{
    if(!dotsEl)return;
    const total=pool[ai].notes.length;
    dotsEl.innerHTML=Array.from({length:total},(_,k)=>`<i class="${k===hi?'on':''}"></i>`).join('');
  };
  const showHighlight=(idx,fade=true)=>{
    hi=idx;
    const n=pool[ai].notes[hi]||pool[ai].notes[0];
    artEl.querySelectorAll('button').forEach((x,k)=>x.setAttribute('aria-pressed',k===hi));
    paintDots();
    if(fade&&!reduce){
      noteEl.classList.add('is-fade');
      setTimeout(()=>{noteEl.innerHTML=`<b>${E(n[0])}</b>${E(n[1])}`;noteEl.classList.remove('is-fade')},180);
    }else{
      noteEl.innerHTML=`<b>${E(n[0])}</b>${E(n[1])}`;
    }
  };
  const bindButtons=()=>{
    artEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      paused=true;
      showHighlight(+b.dataset.n,true);
    });
  };
  const nextStep=()=>{
    if(paused||document.hidden||document.body.classList.contains('edite')||leaf.matches(':hover,:focus-within'))return;
    const cur=pool[ai];
    if(hi+1<cur.notes.length){showHighlight(hi+1,true);return}
    if(pool.length>1){
      ai=(ai+1)%pool.length;hi=0;
      const nx=pool[ai];
      leaf.classList.add('is-switching');
      setTimeout(()=>{
        refEl.textContent=nx.r;
        artEl.innerHTML=nx.html;
        bindButtons();
        showHighlight(0,false);
        leaf.classList.remove('is-switching');
      },260);
    }else{
      showHighlight(0,true);
    }
  };
  bindButtons();
  paintDots();
  if(!reduce)setInterval(nextStep,3600);
})();

const lier=el=>{const w=document.createTreeWalker(el,4),L=[];while(w.nextNode())if(/\bart\. \d/.test(w.currentNode.data))L.push(w.currentNode);L.forEach(t=>{const s=document.createElement('span');s.innerHTML=t.data.replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])).replace(/\bart\. (\d+)/g,'<a class="la" href="#article-cocc-$1">art. $1</a>');t.replaceWith(s)})};
const annoH=x=>{let i=0;const nb=(x.t.match(/\[.+?\]/g)||[]).length,xx=Array.from({length:nb},(_,k)=>(x.x[k]||['','']).map(E));return `<figure class="anno"><small>${E(x.r)}</small><div class="art${x.t.length>230?' lon':''}">${E(x.t).replace(/\n/g,'<br>').replace(/\[(.+?)\]/g,(_,t)=>`<button aria-pressed="${!i}" data-n="${i++}">${t}</button>`)}</div><p class="note" aria-live="polite"><b>${xx[0][0]}</b>${xx[0][1]}</p><div class="pd"><span>Touche un passage surligné.</span><a href="#article-${x.c}-${x.n}">Lire l'article</a></div></figure>`};
let TA=D.expliques;const annoDe=(c,n)=>TA.find(z=>z.c===c&&z.n===n);
const refA=(c,n)=>`${D.noms[c]||CT[c]?.t||c}, article ${n==='1'?'premier':n}`,ecA=l=>l.map(z=>`Article : ${D.noms[z.c]||z.c} ${z.n}${/extrait/.test(z.r||"")?" (extrait)":""}\nTexte : ${z.t}\nExplications\n${z.x.map(q=>q[0]+' : '+q[1]).join('\n')}`).join('\n\n');
const lisA=t=>{const R=[];let z=null,e=0;for(let l of t.replace(/\u00a0/g,' ').split('\n')){l=l.trim();if(!l)continue;let m=l.match(/^article\s*:\s*(.+?)[ ,]+(?:article\s+)?(premier|\d+(?:-\d+)*(?:-?(?:bis|ter))?)\s*(\(extrait\))?$/i);if(m){const nm=m[1].trim(),p=plat(nm).trim();let c=Object.keys(D.noms).find(k=>plat(D.noms[k]).trim()===p||k===p);if(!c){c='p'+p.replace(/[^a-z0-9]/g,'');D.noms[c]=nm}z={c,n:m[2].toLowerCase()==='premier'?'1':m[2],t:'',x:[]};z.r=refA(z.c,z.n)+(m[3]?' (extrait)':'');R.push(z);e=0;continue}if(!z||e===2)continue;if(/^remarques?\s*:/i.test(l)||Object.values(D.noms).includes(l)){e=2;continue}if(/^explications?\s*:?$/i.test(l)){e=1;continue}if(!e){l=l.replace(/^texte\s*:\s*/i,'');if(l)z.t+=(z.t?'\n':'')+l;continue}l=l.replace(/^\d+\s*[.)]\s*/,'');m=l.match(/^(.+?)\s*:\s*(.*)$/);const nb=(z.t.match(/\[.+?\]/g)||[]).length;if(m&&(z.x.length<nb||!z.x.length))z.x.push([m[1],m[2]]);else if(z.x.length)z.x[z.x.length-1][1]+=' '+l}return R.map(q=>{const p=(q.t.match(/\[.+?\]/g)||[]).length;return{...q,err:!q.t?'pas de texte':!p?'aucun passage entre crochets':q.x.length!==p?`${p} passage(s) surligné(s) pour ${q.x.length} explication(s)`:q.x.some(y=>!y[1])?'une explication est vide':''}})};
const ANO={k:Math.random()*TA.length|0};
document.addEventListener('click',e=>{const b=e.target.closest('.anno button[data-n]');if(!b||document.body.classList.contains('edite'))return;const f=b.closest('.anno'),x=TA.find(z=>z.r===f.querySelector('small').textContent)||TA.find(z=>f.innerHTML.includes(`#article-${z.c}-${z.n}"`));f.querySelectorAll('.art button').forEach(z=>z.setAttribute('aria-pressed',z===b));const n=x.x[b.dataset.n]||['',''];f.querySelector('.note').innerHTML=`<b>${E(n[0])}</b>${E(n[1])}`});
function accueil(){const ha=document.querySelector('.hero .acts');ha.querySelectorAll('[data-nv]').forEach(x=>x.remove());ha.insertAdjacentHTML('beforeend',visN().map(k=>`<a class="btn" data-nv href="#${k}">${LV[k][0]}</a>`).join(''));$('hbib').innerHTML=visR().map(b=>{const n=b.k==='jurisprudence'?tousAr().length+' décisions résumées':b.k==='expliques'?TA.length+' articles surlignés et commentés':b.k==='textes'?'Constitution, COCC, famille, pénal et procédures':b.k==='communautaire'?'Traité, droit commercial, sociétés':b.d||titres(b).map(z=>z.c).join(', ');return `<li><a href="#bibliotheque-${b.k}">${pas(b.i)}<span><b>${b.t}</b><small>${n}</small></span></a></li>`}).join('')+`<li><a href="#bibliotheque-ressources">${pas('livres')}<span><b>Cours et autres ressources</b><small>${(AJ.filter(a=>['cours','fiche','revision','support','methode','article','decision','cas','audio','quiz','cartes'].includes(a.type)).length)} ressources pédagogiques</small></span></a></li>`;$('hano').innerHTML=annoH(TA[ANO.k]);$('htyp').innerHTML=Object.keys(TI).filter(k=>k==='Audio'||RS.some(r=>r.ty===k)).map(k=>`<button data-ht="${k}">${pas(TI[k])}${PL[k]||k}</button>`).join('');$('htyp').onclick=e=>{const b=e.target.closest('[data-ht]');if(b){typ=b.dataset.ht;$('q').value='';$('fn').value='';location.hash='ressources'}}}
document.querySelector('.ruban .ri').innerHTML=ic('plume');document.querySelector('.ruban .fr').innerHTML=ic('balance')+ic('livres')+ic('code');
{let i=1;const go=()=>{const a=$('rub'),x=D.ruban[i=(i+1)%D.ruban.length];a.style.opacity=0;setTimeout(()=>{a.href=`#article-${x[0]}-${x[1]}`;a.innerHTML=`<q>${x[2]}</q> <small>${x[3]}</small>`;a.style.opacity=1},350)};if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!document.hidden&&!$('rub').matches(':hover,:focus')&&!document.body.classList.contains('edite'))go()},11000)}
const nf=k=>D[k].fiches.filter(x=>x.f).length;
const LV={l1:['Licence 1','intro','n1',"Les premières matières de droit, à partir des textes sénégalais."],l2:['Licence 2','contrats','n2',"Les matières de deuxième année, avec le Code des obligations civiles et commerciales."]};
const parts=k=>{const d=D[k];return [['fiches','Fiches de cours',nf(k)],['cartes','Flashcards',d.cartes.length],['quiz','Questions de quiz'+'',d.quiz.length],['cas','Cas pratique',1],['carte','Carte mentale',1]]};
const fusN=l=>{for(const k in LV)if(LV[k][4])delete LV[k];(l||[]).forEach(z=>LV[z.k]=[E(z.t),null,'n4',E(z.d||''),z.t]);const f=$('fn');f.querySelectorAll('[data-nv]').forEach(o=>o.remove());(l||[]).forEach(z=>{const o=new Option(z.t,z.t);o.dataset.nv=1;f.add(o,f.options[f.options.length-2])})};
const nivs=()=>Object.keys(LV).filter(k=>LV[k][4]),resN=k=>AJ.filter(a=>!['code','decision','annot'].includes(a.type)&&a.niveau===LV[k][4]),visN=()=>nivs().filter(k=>(typeof proprio!=='undefined'&&proprio)||resN(k).length);
for(const k in L3)LV[k]=[L3[k][0],null,'n4',L3[k][1]];
LV.l3=['Licence 3 et Master',null,'n4','Choisis ta spécialité.'];

function pans(id){
  const cartesNiveaux=['l1','l2'].map(l=>{
    const v=LV[l];
    return `<article class="pan ${v[2]}"><div class="t"><span class="pas">${ic(l==='l1'?'un':'deux')}</span><h2>${v[0]}</h2></div><p>${v[3]}</p><a class="btn f" href="#${l}">Voir les matières</a></article>`;
  }).join('');
  const carteL3=`<article class="pan n4"><div class="t"><span class="pas">${ic('toque')}</span><h2>Licence 3 et Master</h2></div><p>Les matières de spécialité (droit privé et droit public).</p><a class="btn f" href="#l3">Voir les matières</a></article>`;
  const carteMeth=`<article class="pan n3"><div class="t"><span class="pas">${ic('plume')}</span><h2>Méthodologie générale</h2></div><p>Les exercices demandés dans toutes les matières.</p><a class="btn f" href="#methode">Voir la méthodologie</a></article>`;
  const cartesPerso=visN().map(k=>{
    const n=resN(k).length;
    return `<article class="pan n4"><div class="t"><span class="pas">${ic('toque')}</span><h2>${LV[k][0]}</h2></div><p>${LV[k][3]}</p>${n?`<a class="btn f" href="#${k}">Voir les matières</a>`:'<span class="pay g">En préparation</span>'}</article>`;
  }).join('');
  $(id).innerHTML=cartesNiveaux+carteL3+carteMeth+cartesPerso;
  $(id).classList.toggle('plus',visN().length>0);
}

const SON={},lecteur=a=>{const src=SON[a.id]||E(a.fichier)+'?v='+a.maj;return `<div class="son adel-audio-card"><div class="adel-audio-header"><b class="adel-audio-title">${E(a.titre)}</b><span class="adel-audio-badge">Audio</span></div>${a.desc?`<small class="adel-audio-desc">${E(a.desc)}</small>`:''}<audio class="adel-audio-player" controls preload="metadata" src="${src}">Votre navigateur ne prend pas en charge la lecture audio.</audio><div class="adel-audio-controls"><button type="button" class="adel-speed-btn is-active" data-speed="1">1×</button><button type="button" class="adel-speed-btn" data-speed="1.25">1.25×</button><button type="button" class="adel-speed-btn" data-speed="1.5">1.5×</button><a href="${src}" download class="adel-audio-download">Télécharger</a></div></div>`};
TI.Audio='casque';PL.Audio='Audios';VC.casque='#8a1c6b';IC.casque='<path d="M4 15v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="5" height="7" rx="2" fill="currentColor" fill-opacity=".28"/><rect x="16" y="14" width="5" height="7" rx="2" fill="currentColor" fill-opacity=".28"/>';
function ecoute(){if(!D[m]||!$('corps'))return;let z=$('ecoute');if(tab!=='fiches'){if(z)z.hidden=true;return}if(!z){$('corps').insertAdjacentHTML('beforebegin','<div class="w" id="ecoute"></div>');z=$('ecoute')}z.hidden=false;const nv=LV[MAT[m]?.[1]||(m==='intro'?'l1':'l2')][0],l=AJ.filter(a=>a.type==='audio'&&a.niveau===nv&&(!a.matiere&&!MAT[m]||plat(a.matiere).trim()===plat(D[m].titre).trim())),h=l.map(lecteur).join(''),empty='<div class="adel-audio-card adel-audio-card--empty"><div class="adel-audio-header"><b class="adel-audio-title">Version audio &amp; podcasts</b><span class="adel-audio-badge adel-audio-badge--soon">Bientôt</span></div><small class="adel-audio-desc">Les cours lus et podcasts de cette matière apparaîtront ici, avec lecture à vitesse réglable (1×, 1.25×, 1.5×) et téléchargement hors ligne.</small></div>';const key=h||'__EMPTY__';if(z._h!==key){z._h=key;z.innerHTML='<h2 style="margin-bottom:14px">À écouter</h2>'+(h||empty)}}
const TYA={audio:['Audio','casque'],cours:['Cours complet','livres'],fiche:['Fiche de cours','fiches'],revision:['Fiche de révision','fiches'],support:['Autre document','journal'],methode:['Méthode','plume'],article:['Article de doctrine','journal'],decision:['Décision','marteau'],cas:['Cas pratique corrigé','plume'],quiz:['Questions de quiz','quiz'],cartes:['Flashcards','cartes'],annot:['Articles expliqués','plume'],code:['Texte de loi','code']};const lisAj=l=>`<ul class="ls">${l.map(a=>`<li><a href="#doc-${a.id}">${pas(TYA[a.type]?.[1]||'fiches')}<b>${E(a.titre)}</b><span>${E(a.matiere||'')}</span></a></li>`).join('')}</ul>`;
const pagerHtml=(items,render,cls='liv')=>`<div class="adel-paginated"><ul class="${cls}">${items.map(render).join('')}</ul><div class="adel-pagination" hidden></div></div>`;
function initADeLPagination(root=document){root.querySelectorAll('.adel-paginated').forEach(box=>{if(box.dataset.adelPagerReady)return;box.dataset.adelPagerReady='1';const rows=[...box.querySelectorAll(':scope > ul > li[data-adel-page-row]')],nav=box.querySelector(':scope > .adel-pagination'),size=15;if(!nav||rows.length<=size){rows.forEach(x=>x.hidden=false);if(nav)nav.hidden=true;return}let page=0;const total=Math.ceil(rows.length/size);const paint=()=>{rows.forEach((x,i)=>x.hidden=Math.floor(i/size)!==page);nav.hidden=false;nav.innerHTML=`<button type="button" data-page-prev ${page===0?'disabled':''}>Précédent</button><span>Page ${page+1} sur ${total} · ${rows.length} entrées</span><button type="button" data-page-next ${page>=total-1?'disabled':''}>Suivant</button>`};nav.addEventListener('click',e=>{if(e.target.closest('[data-page-prev]'))page=Math.max(0,page-1);else if(e.target.closest('[data-page-next]'))page=Math.min(total-1,page+1);else return;paint();box.scrollIntoView({block:'nearest',behavior:'smooth'})});paint()})}
const foldTools=()=>`<div class="adel-fold-tools"><button type="button" data-adel-fold-all="open">Tout déplier</button><button type="button" data-adel-fold-all="close">Tout replier</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-adel-fold-all]');if(!b)return;const tools=b.closest('.adel-fold-tools'),next=tools?.nextElementSibling;const zone=b.closest('[data-adel-fold-zone]')||(next?.matches('[data-adel-fold-zone]')?next:document);zone.querySelectorAll('details.adel-fold').forEach(d=>d.open=b.dataset.adelFoldAll==='open')});

/* Matières déroulables dans "Voir les matières" + verrouillage "En préparation" */
function statsMat(k){
  const d=D[k];
  if(!d)return [];
  const nbFiches=Array.isArray(d.fiches)?d.fiches.filter(x=>x.f).length:0;
  const nbCartes=Array.isArray(d.cartes)?d.cartes.length:0;
  const nbQuiz=Array.isArray(d.quiz)?d.quiz.length:0;
  const nbCas=(d.cas_pratiques?.length||(d.cas?1:0))+(typeof AJ!=='undefined'?AJ.filter(a=>a.type==='cas'&&a.matiere&&plat(a.matiere)===plat(d.titre)).length:0);
  const hasCarte=d.carte?1:0;
  return [
    ['fiches','Fiches de cours',nbFiches,nbFiches+' fiche'+(nbFiches>1?'s':'')],
    ['cartes','Flashcards',nbCartes,nbCartes+' flashcard'+(nbCartes>1?'s':'')],
    ['quiz','Quiz',nbQuiz,nbQuiz+' question'+(nbQuiz>1?'s':'')],
    ['cas','Cas pratique',nbCas,nbCas+' cas pratique'+(nbCas>1?'s':'')],
    ['carte','Carte mentale',hasCarte,'Carte mentale']
  ].filter(x=>x[2]>0);
}
function blocMat(k){
  const d=D[k];
  const stats=statsMat(k);
  if(!stats.length){
    return `<div class="adel-fold--disabled" aria-disabled="true"><b>${E(d?.titre||k)}</b><em>En préparation</em></div>`;
  }
  const resume=stats.map(s=>s[3]).join(' · ');
  return `<details class="adel-fold"><summary><b>${E(d.titre)}</b><small>${E(resume)}</small></summary><div data-adel-fold-content>${d.chapeau?`<p style="margin:8px 0 14px">${d.chapeau}</p>`:''}<div class="mat-btns">${stats.map(([slug,label,count])=>`<a class="mat-btn" href="#${k}-${slug}">${pas(TB[slug])}<span class="mb-t">${label}</span><span class="mb-c">${count}</span></a>`).join('')}</div><p style="margin-top:14px"><a class="btn f" href="#${k}">Ouvrir le cours</a></p></div></details>`;
}

function niveau(l){
  const v=LV[l],d=D[v[1]];$('nt').innerHTML=v[0];$('nc').innerHTML=v[3];
  if(l==='l3'){$('ncorps').innerHTML=Object.keys(L3).map(k=>`<article class="cr"><div><h2>${k==='l3prive'?'Droit privé':'Droit public'}</h2><p>${L3[k][1]}</p></div><div><a class="btn f" href="#${k}">Voir les matières</a></div></article>`).join('');return}
  if(L3[l]){
    const aj=AJ.filter(a=>!['code','decision','quiz','cartes','annot'].includes(a.type)&&a.niveau===v[0]);
    $('ncorps').innerHTML=foldTools()+'<div class="adel-fold-zone" data-adel-fold-zone>'+matsDe(l).map(blocMat).join('')+'</div>'+(aj.length?`<article class="cr"><div><h2>Autres ressources</h2></div>${lisAj(aj)}</article>`:'');
    return;
  }
  if(v[4]){
    const G=new Map();resN(l).forEach(a=>{const g=a.matiere||'Autres ressources';G.has(g)||G.set(g,[]);G.get(g).push(a)});
    $('ncorps').innerHTML=G.size?[...G].map(([g,a])=>`<article class="cr"><div><h2>${E(g)}</h2></div><div>${a.filter(z=>z.type==='audio').map(lecteur).join('')}${lisAj(a.filter(z=>z.type!=='audio'))}</div></article>`).join(''):'<p>Ce niveau est en préparation.</p>';
    return;
  }
  const aj=AJ.filter(a=>!['code','decision','quiz','cartes','annot'].includes(a.type)&&a.niveau===v[0]);
  $('ncorps').innerHTML=foldTools()+'<div class="adel-fold-zone" data-adel-fold-zone>'+[v[1],...matsDe(l)].map(blocMat).join('')+'</div>'+D.bientot[l].map(b=>`<div class="adel-fold--disabled" aria-disabled="true"><b>${E(b[0])}</b><em>En préparation</em></div>`).join('')+(aj.length?`<article class="cr"><div><h2>Autres ressources</h2><p>Ajoutées récemment.</p></div>${lisAj(aj)}</article>`:'')+`<article class="cr meth-carte"><div><h2>Méthodologie générale</h2></div><div><p>Cas pratique, fiche d'arrêt, dissertation, commentaire : les règles de forme comptent dans chaque matière.</p><a class="btn" href="#methode">Voir la méthodologie</a></div></article>`;
}

const plat=x=>String(x).replace(/<[^>]+>/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').toLowerCase();
const RS=[];for(const l of ['l1','l2']){const k=LV[l][1],d=D[k],nv=LV[l][0],c=LV[l][2],add=(ty,t,h,tx)=>RS.push({ty,t,h,nv,c,m:d.titre,x:plat(t+' '+ty+' '+d.titre+' '+nv+' '+JSON.stringify(tx))});
d.fiches.forEach((f,i)=>f.f&&add('Fiche de cours',f.t,`${k}-fiches-${i+1}`,f.f));add('Flashcards',`${d.cartes.length} flashcards`,k+'-cartes',d.cartes);add('Quiz',`Quiz de ${d.quiz.length} questions`,k+'-quiz',d.quiz);add('Cas pratique',d.cas.titre,k+'-cas',d.cas);add('Carte mentale',`Carte mentale : ${d.carte[0].toLowerCase()}`,k+'-carte',d.carte)}
for(const k in MAT){const d=D[k],l=MAT[k][1],add=(ty,t,h,tx)=>RS.push({ty,t,h,nv:LV[l][0],c:LV[l][2],m:d.titre,x:plat(t+' '+ty+' '+d.titre+' '+JSON.stringify(tx))});
d.fiches.forEach((f,i)=>f.f&&add('Fiche de cours',f.t,`${k}-fiches-${i+1}`,f.f));if(d.cartes.length)add('Flashcards',`${d.cartes.length} flashcards`,k+'-cartes',d.cartes);if(d.quiz.length)add('Quiz',`Quiz de ${d.quiz.length} questions`,k+'-quiz',d.quiz);if(d.cas)add('Cas pratique',d.cas.titre,k+'-cas',d.cas);if(d.carte)add('Carte mentale',`Carte mentale : ${d.titre}`,k+'-carte',d.carte)}
D.methode.forEach((x,i)=>RS.push({ty:'Méthode',t:x.t,h:'methode-'+(i+1),nv:'Méthodologie',c:'n3',m:'Toutes les matières',x:plat(x.t+' methode methodologie '+JSON.stringify(x))}));
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let AJ=[];const CT={};
const PDFS={audcg:'acte-uniforme-droit-commercial-general',auscgie:'acte-uniforme-societes-commerciales',famille:'code-de-la-famille',cpc:'code-de-procedure-civile',cpp:'code-de-procedure-penale',cocc:'code-des-obligations-civiles-et-commerciales',penal:'code-penal',constitution:'constitution-du-senegal',donnees:'loi-sur-les-donnees-personnelles',traite:'traite-ohada'};
window.ADEL_PDF_MAP=window.ADEL_PDF_MAP||{};fetch('pdf/_manifest.json?v='+Date.now()).then(r=>r.ok?r.json():null).then(m=>{if(m&&typeof m==='object'){window.ADEL_PDF_MAP=m;try{rafr()}catch(err){console.warn('ADeL',err)}}}).catch(()=>{});const pdfDeCode=(k,z)=>{const obj=z||CT[k];const a=obj?.a;const m=window.ADEL_PDF_MAP||{};const raw=obj?.pdf||a?.pdf||obj?.p||(PDFS[k]?'pdf/'+PDFS[k]+'.pdf':'');if(raw&&m[raw])return m[raw];if(a?.id){if(m['ajouts/'+a.id+'.txt'])return m['ajouts/'+a.id+'.txt'];if(m['ajouts/'+a.id+'.pdf'])return m['ajouts/'+a.id+'.pdf'];}return raw};
const LI=(z,x)=>{const pdf=pdfDeCode(z.k,z);const nom=pdf?pdf.split('/').pop():(z.k||'document')+'.pdf';const dl=pdf?`<a href="${E(pdf)}" target="_blank" rel="noopener">Ouvrir PDF</a><a href="${E(pdf)}" download="${E(nom)}" data-export-text="${E(z.k)}" rel="noopener">Télécharger</a>`:`<a href="#article-${E(z.k)}" data-export-text="${E(z.k)}">Télécharger le PDF</a>`;return `<li class="ln" data-adel-page-row style="--b:${x.b}"><div class="cov" aria-hidden="true">${E(z.c).replace(/Consti|Procé|commer|person|Socié/g,'$&\u00ad')}<i>${ic(x.i)}</i></div><div><b>${E(z.t)}</b><small>${E(z.d)}</small><div class="ac"><a href="#article-${E(z.k)}">Lire</a>${dl}</div></div></li>`};
const fusR=l=>{D.biblio=D.biblio.filter(b=>!b.perso);const i=D.biblio.findIndex(b=>b.k==='communautaire')+1;D.biblio.splice(i,0,...(l||[]).map((z,j)=>({k:z.k,t:z.t,d:z.d||'',i:'monde',b:['#0b6572','#8a1c6b','#b04a0c','#4b2bbf'][j%4],l:[],perso:true})))},visR=()=>D.biblio.filter(b=>!b.perso||proprio||titres(b).length);let AR={};const remp=k=>AJ.find(a=>a.type==='code'&&a.remplace===k),rayon=k=>D.biblio.find(b=>b.k===k),titres=x=>x.l.map(z=>{const a=remp(z.k);return a?{...z,t:a.titre,d:a.desc||z.d,v:a.date?'Version : '+a.date+'.':'',p:a.pdf||null,pdf:a.pdf||null,s:'',a}:z}).concat(AJ.filter(a=>a.type==='code'&&!a.remplace&&(a.rayon||'textes')===x.k).map(a=>({k:'aj'+a.id,c:a.titre,t:a.titre,d:a.desc||'',g:'Ajoutés récemment',p:a.pdf||null,pdf:a.pdf||null,a})));
const majCT=()=>{for(const k in CT)delete CT[k];D.biblio.forEach(x=>titres(x).forEach(z=>CT[z.k]=z))};majCT();
const RT={test:l=>/^[A-ZÀ-Þ]/.test(l)&&!/\.{4}|…{2}/.test(l)&&/^(?:(?:premi[eè]re|deuxi[eè]me|troisi[eè]me|quatri[eè]me)\s+partie|(?:partie|(?:sous[- ])?(?:livre|titre|chapitre|section)|paragraphe)\s+(?:premi[eè]re?|pr[eé]liminaire|unique|deuxi[eè]me|troisi[eè]me|quatri[eè]me|cinqui[eè]me|[ivxl]+|\d+)(?:\s*(?:bis|ter))?(?![a-zà-ÿ]))/i.test(l)};
const RA=/^[«\s]*(?:art(?:icle)?\.?)\s*(premier|1er|[LR]?\.?\s?\d+(?:[-. ]\d+)*(?:\s*(?:bis|ter|quater))?)\s*(?:[.:\-–—]+\s*|$)(.*)$/i;
function decoupe(t){const A=[];let cur=null,H=[],P=[];const ajouter=(lignes,l)=>{const z=lignes[lignes.length-1];if(z&&!/^([-–•]|\d+[°.)])/.test(l)&&(/[a-zéèàç,'’-]$/.test(z)&&/^[a-zéèàç]/.test(l)||z.length>60&&!/[.;:!?»)]$/.test(z)))lignes[lignes.length-1]=/-$/.test(z)?z.slice(0,-1)+l:z+' '+l;else lignes.push(l)};for(let l of t.replace(/\r/g,'').split('\n')){l=l.trim();if(!l||/\.{8}/.test(l))continue;const m=l.match(RA);if(m){const contenu=P.splice(0);if(m[2])contenu.push(m[2]);cur=[m[1].toLowerCase().replace(/premier|1er/,'1').replace(/[.\s]+/g,'-').replace(/^-|-$/g,''),contenu,'',''];if(H.length)cur.push(H);H=[];A.push(cur);continue}if(RT.test(l)&&l.length<200){const w=l.toLowerCase();H.push([/partie/.test(w.slice(0,20))?0:/^livre/.test(w)?1:/titre/.test(w.slice(0,11))?2:/^(sous-)?chap/.test(w)?3:/^sous-sec/.test(w)?5:/^sec/.test(w)?4:6,l]);continue}if(H.length&&l===l.toUpperCase()&&/[A-Z]{3}/.test(l)){H[H.length-1][1]+=' '+l;continue}if(H.length)P.push(l);else if(cur)ajouter(cur[1],l);else P.push(l)}if(P.length||H.length){if(cur){if(!cur[4]&&H.length)cur.push(H);else if(H.length)cur[4]=(cur[4]||[]).concat(H);cur[1].push(...P)}else A.push(['texte',P,'','',H])}A.forEach(a=>a[1]=a[1].join('\n'));return A}
const TX={},textes=k=>brut(k).then(T=>{const m=AR[k];return m?T.map(a=>m[a[0]]?[a[0],m[a[0]].x,m[a[0]].n??a[2],m[a[0]].t??a[3],a[4]]:a):T});const brut=k=>remp(k)?corpsAj(remp(k).id).then(decoupe):TX[k]||(TX[k]=k.startsWith('aj')?corpsAj(k.slice(2)).then(decoupe):new Promise((ok,ko)=>{const e=document.createElement('script');e.src=`texte-${k}.js`;e.onload=()=>ok(window.ADEL_TEXTES[k]);e.onerror=ko;document.head.append(e)}));
const formA=(c,v)=>`<form id="fa"><select id="ca" aria-label="Texte"><option value="*" ${c==='*'?'selected':''}>Tous les textes</option>${Object.keys(CT).map(k=>`<option value="${k}" ${k===c?'selected':''}>${E(k==='cocc'?'COCC (obligations)':CT[k].c)}</option>`).join('')}</select><input type="search" id="va" aria-label="Numéro d'article ou mot" placeholder="Un numéro (118) ou un mot (dol)" value="${v||''}"><button class="btn f">Chercher</button></form>`;
const brF=()=>{const f=$('fa');if(f)f.onsubmit=e=>{e.preventDefault();const v=$('va').value.trim(),c=$('ca').value;if(c==='*'){QT=v;if(location.hash==='#bibliotheque')chercheTout();else location.hash='bibliotheque';return}const h='article-'+c+(v?'-'+encodeURIComponent(v.replace(/^art(icle|\.)?\s*/i,'').replace(/^(premier|1er)$/i,'1').replace(/\s+/g,/^\d/.test(v)?'-':' ')):'');if(location.hash.slice(1)===h)route();else location.hash=h}};
const tousAr=()=>AJ.filter(a=>a.type==='decision').map(a=>({t:a.titre,d:a.date||'',c:a.source||'',n:'',q:'',r:'',x:'',b:'',id:a.id,m:a.desc||'',g:a.matiere||'Autres décisions'})).concat(D.arrets.map((a,i)=>({...a,g:a.m,i})));
const decs=q=>trouve(tousAr(),q||'',a=>lisse(Object.values(a).join(' ')),a=>lisse(a.t+' '+(a.g||'')));
const decH=l=>l.length?l.map(a=>a.id?`<article><span class="rf">${E([a.c,a.d].filter(Boolean).join(', '))}</span><h3>${E(a.t)}</h3><p>${E(a.m)}</p><p style="margin-top:12px"><a href="#doc-${a.id}">Lire la décision</a></p></article>`:`<article id="dec-${a.i}"><span class="rf">Cour suprême, ${a.c}, ${a.d}, n° ${a.n}</span><h3>${a.t}</h3><p><b>La question.</b> ${a.q}</p><p><b>La réponse.</b> ${a.r}</p><div class="mt"><span>${a.x.replace(/COCC, articles? (\d+)/,'<a href="#article-cocc-$1">$&</a>').replace(/Code de la famille, articles? (\d+)/,'<a href="#article-famille-$1">$&</a>').replace(/Code pénal, articles? (\d+)/,'<a href="#article-penal-$1">$&</a>').replace(/Code de procédure pénale, articles? (\d+)/,'<a href="#article-cpp-$1">$&</a>').replace(/Code de procédure civile, articles? (\d+)/,'<a href="#article-cpc-$1">$&</a>')}</span><span>${a.b}</span></div></article>`).join(''):'<p>Aucune décision ne correspond. Essaie un autre mot, par exemple : preuve, divorce, bail.</p>';
let QT='',nQT=0;
async function chercheTout(){const z=$('atous');if(!z)return;const mt=++nQT,v=QT.replace(/^art(icle|\.)?\s*/i,'').trim();$('va').value=QT;
if(!v){z.innerHTML='<p style="margin-top:20px">Écris un numéro ou un mot.</p>';return}
z.innerHTML='<p style="margin-top:20px">Recherche dans tous les textes…</p>';
const num=/^(\d+([ -](bis|ter|quater))*|premier|1er)$/i.test(v),id=v.toLowerCase().replace(/^(premier|1er)$/,'1').replace(/\s+/g,'-'),K=Object.keys(CT);
const R=await Promise.allSettled(K.map(k=>textes(k)));if(mt!==nQT||!z.isConnected)return;
let rate=0;const G=[];R.forEach((r,i)=>{const k=K[i];if(r.status!=='fulfilled'){rate++;delete TX[k];return}let l;if(num)l=r.value.filter(a=>a[0]===id);else{const x=trouve(r.value,v,a=>lisse(a[3]+' '+a[1]),a=>lisse(a[3]));l=x.tous?x.l:[]}if(l.length)G.push([k,l])});
const lien=(k,a)=>`<li><a href="#article-${k}-${a[0]}">${a[0]==='texte'?'Le texte':'Article '+nomA(a[0])}${a[3]?'. '+E(a[3]):''}</a><br><small>${E(a[1].slice(0,140))}${a[1].length>140?'…':''}</small></li>`;
z.innerHTML=(G.length?G.map(([k,l])=>`<section class="st"><h3>${E(CT[k].t)} <small>(${l.length})</small></h3><ul>${l.slice(0,3).map(a=>lien(k,a)).join('')}</ul>${l.length>3?`<p><a href="#article-${k}-${encodeURIComponent(v)}">Voir les ${l.length} résultats</a></p>`:''}</section>`).join(''):'<p style="margin-top:20px">Aucun article trouvé. Essaie un autre mot.</p>')+(rate?`<p class="aide">${rate} texte${rate>1?'s n’ont':' n’a'} pas pu être chargé. Vérifie ta connexion puis relance la recherche.</p>`:'')}
function rayons(k,ci){
if(k==='ressources'){
 const types=['cours','fiche','revision','support','methode','article','decision','cas','audio','quiz','cartes'];
 const documents=AJ.filter(a=>types.includes(a.type)).map(a=>({...a,_href:'#doc-'+a.id,_label:TYA[a.type]?.[0]||'Document'}));
 const ressources=documents;
 $('bfil').innerHTML='<nav class="fil" aria-label="Chemin"><a href="#bibliotheque">Bibliothèque</a></nav>';
 $('acorps').innerHTML='';$('btit').textContent='Cours et autres ressources';$('bbul').textContent='Cours, fiches, doctrine, cas pratiques, décisions, quiz et flashcards classés par domaine.';
 if(!ressources.length){$('rayons').innerHTML='<p>Aucune ressource pédagogique ajoutée pour le moment.</p>';return}
 const G=new Map();ressources.forEach(a=>{const g=a.domaine||a.matiere||'Autres ressources';if(!G.has(g))G.set(g,[]);G.get(g).push(a)});
 $('rayons').innerHTML=foldTools()+`<div class="adel-fold-zone" data-adel-fold-zone>`+[...G].sort((a,b)=>a[0].localeCompare(b[0],'fr')).map(([g,L])=>`<details class="adel-fold"><summary><b>${E(g)}</b><small>${L.length} ressource${L.length>1?'s':''}</small></summary><div data-adel-fold-content>${pagerHtml(L.sort((a,b)=>(a.titre||'').localeCompare(b.titre||'','fr')),a=>`<li class="ln" data-adel-page-row><div class="cov" aria-hidden="true">${E(a._label||TYA[a.type]?.[0]||'Document')}<i>${ic(TYA[a.type]?.[1]||'livres')}</i></div><div><b>${E(a.titre)}</b><small>${E([a._label||TYA[a.type]?.[0],a.matiere,a.niveau].filter(Boolean).join(' · '))}</small><small>${E(a.desc||'')}</small><div class="ac"><a href="${E(a._href)}">${a.type==='annot'?"Lire l’article expliqué":'Ouvrir'}</a>${a.type!=='annot'&&(a.pdf||a.fichierOriginal)?`<a href="${E(a.pdf||a.fichierOriginal)}" download="${E(a.originalNom||a.titre)}" rel="noopener">Télécharger l'original</a>`:''}</div></div></li>`,'liv')}</div></details>`).join('')+`</div>`;initADeLPagination($('rayons'));return
}
const x=rayon(k);$('bfil').innerHTML=x?'<nav class="fil" aria-label="Chemin"><a href="#bibliotheque">Bibliothèque</a></nav>':'';$('acorps').innerHTML='';$('btit').textContent=x?x.t:'Bibliothèque';$('bbul').textContent=x?x.d:'Un bon juriste cite ses sources. Que veux-tu consulter ?';
if(!x){$('rayons').innerHTML=`<section class="art0"><h2>Trouver un article</h2><p>Donne un numéro ou un mot : le texte s'affiche ici.</p>${formA('*')}</section><div id="atous" aria-live="polite"></div><div class="ray">${visR().map(b=>{const n=titres(b).length;return `<a href="#bibliotheque-${b.k}" style="--t:${VC[b.i]}">${pas(b.i)}<b>${b.t}</b><small>${b.d}</small><small class="n2b">${b.k==='jurisprudence'?tousAr().length+' décisions résumées':b.k==='expliques'?TA.length+' articles':n+(n>1?' textes':' texte')}</small></a>`}).join('')}</div><p style="margin-top:18px"><a href="#ressources">Chercher un cours, une fiche ou un exercice</a></p>`;brF();if(QT)chercheTout();return}
if(k==='jurisprudence'){$('rayons').innerHTML=`<section class="art0"><h2>Trouver une décision</h2><p>Par thème, par article ou par année : preuve, divorce, article 118, 2019.</p><form id="fd"><input type="search" id="vd" aria-label="Chercher une décision" placeholder="Exemple : preuve"></form></section><p class="nb" id="nd" aria-live="polite"></p><div id="ld"></div>`;let mj='';const mat=[...new Set(tousAr().map(z=>z.g))].sort((x,y)=>x.localeCompare(y,'fr'));$('fd').insertAdjacentHTML('afterend','<div class="mats" id="mats"></div>');const go=()=>{const R=decs($('vd').value),l=R.l.filter(z=>!mj||z.g===mj);$('mats').innerHTML=['',...mat].map(z=>`<button type="button" data-mj="${E(z)}" aria-pressed="${z===mj}">${E(z||'Toutes les matières')}</button>`).join('');$('nd').textContent=`${l.length} décision${l.length>1?'s':''}${R.tous?'':'. Aucune ne contient tous ces mots, voici les plus proches'}`;const gs=[...new Set(l.map(z=>z.g))];if(!$('vd').value)gs.sort((x,y)=>x.localeCompare(y,'fr'));$('ld').innerHTML=l.length?gs.map(z=>`<section class="dmt"><h2>${E(z)}<small>${l.filter(y=>y.g===z).length}</small></h2><div class="dec">${decH(l.filter(y=>y.g===z))}</div></section>`).join(''):decH([])};$('mats').onclick=e=>{const b=e.target.closest('[data-mj]');if(b){mj=b.dataset.mj;go()}};$('vd').oninput=go;$('fd').onsubmit=e=>{e.preventDefault();go()};go();if(ci!=null)setTimeout(()=>{const x=$('dec-'+ci);if(x){x.classList.add('vu');x.scrollIntoView({block:'center'})}},60);return}
if(k==='expliques'){$('rayons').innerHTML=`<section class="art0"><h2>Trouver un article expliqué</h2><p>Par numéro ou par notion : 96, dol, traité, preuve.</p><form id="fe"><input type="search" id="ve" aria-label="Chercher un article expliqué" placeholder="Exemple : dol"></form></section><p class="nb" id="ne" aria-live="polite"></p><div id="le"></div>`;const go=()=>{const w=mots($('ve').value),q=$('ve').value.trim(),l=/^\d+$/.test(q)?TA.filter(z=>z.n===q):trouve(TA,q,z=>lisse(z.r+' '+z.t+' '+z.x.flat().join(' ')),z=>lisse(z.r)).l;$('ne').textContent=l.length?`${l.length} article${l.length>1?'s':''}`:'Aucun article expliqué pour cette recherche. Essaie un autre mot.';const c=[...new Set(l.map(z=>z.c))];$('le').innerHTML=c.map(y=>`<section class="eta"><h2 style="font-size:24px;margin-bottom:18px">${E(D.noms[y]||'')}</h2><div class="gan">${l.filter(z=>z.c===y).map(annoH).join('')}</div></section>`).join('')};$('ve').oninput=go;$('fe').onsubmit=e=>{e.preventDefault();go()};go();return}
const L=titres(x).slice().sort((a,b)=>(a.t||'').localeCompare(b.t||'','fr',{sensitivity:'base'}));if(!L.length){$('rayons').innerHTML='<p style="font-size:20px">Aucun texte dans ce rayon pour le moment.</p>';return}
$('rayons').innerHTML=`<section class="art0" style="margin-bottom:28px"><h2>Trouver un article</h2><p>Donne un numéro ou un mot : le texte s'affiche ici.</p>${formA(L[0].k)}</section>${pagerHtml(L,z=>LI(z,x),'liv')}`;initADeLPagination($('rayons'));brF()}
const nomA=n=>n==='1'?'premier':n==='texte'?'':n.replace(/-(bis|ter|quater)$/,' $1'),paras=t=>t.split('\n').map(l=>`<p${/^([-–•]|\d+[°.)]|[a-z][)°])/.test(l)?' class="l"':''}>${E(typo(l))}</p>`).join(''),typo=t=>t.replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
function lire(c,i){const mt=++tour;const el=$('acorps'),tt=CT[c];$('rayons').innerHTML='';if(!tt)return article(c,'');el.innerHTML='<p>Ouverture du texte…</p>';textes(c).then(T=>{if(mt!==tour)return;if(!Array.isArray(T)||!T.length){el.innerHTML='<p>Ce texte ne contient aucun article lisible.</p>';return}const L=[];T.forEach((a,k)=>(a[4]||[]).forEach(h=>L.push([k,h])));const debut=Math.max(0,Math.min(T.length-1,Number.isFinite(+i)?(+i||0):0));const borne=pos=>{const actif=L.filter(z=>z[0]<=pos).slice(-1)[0]||[0,[0,'']];let fin=T.length;for(const z of L){if(z[0]>pos&&z[1][0]<=actif[1][0]){fin=z[0];break}}return Math.min(fin,pos+60)};const actif=L.filter(z=>z[0]<=debut).slice(-1)[0]||[0,[0,'']];const h=actif[1];const coupe=borne(debut);let precedent=0;if(debut>0){let curseur=0,garde=0;while(curseur<debut&&garde++<2000){const fin=borne(curseur);if(fin>=debut){precedent=curseur;break}if(fin<=curseur)break;precedent=fin;curseur=fin}}const pages=T.slice(debut,coupe).map((a,k)=>`${(a[4]||[]).filter(z=>k||z[0]>=h[0]).map(z=>`<h2 style="${z[0]>3?'font-size:21px':''}">${E(z[1])}</h2>`).join('')}<h3 class="n"><a href="#article-${c}-${a[0]}">${a[0]==='texte'?'':'Article '+nomA(a[0])}${a[3]?'. '+E(a[3]):''}</a></h3><div class="tx" data-ar="${c}|${a[0]}">${paras(a[1])}</div>${a[2]?`<p class="av">${E(a[2])}</p>`:''}`).join('');el.innerHTML=`<div class="lec"><p><a href="#article-${c}">Revenir au plan</a></p>${pages}<div class="row" style="margin-top:36px">${debut>0?`<a class="btn" href="#lire-${c}-${precedent}">Partie précédente</a>`:''}${coupe<T.length?`<a class="btn f" href="#lire-${c}-${coupe}">Continuer la lecture</a>`:''}</div></div>`;scrollTo(0,0)}).catch(()=>el.innerHTML="<p>Le texte ne s'est pas chargé. Vérifie ta connexion, puis réessaie.</p>")}
let tour=0;async function article(c,q){const mt=++tour;if(!CT[c]){$('rayons').innerHTML='';$('acorps').innerHTML='<p>Ce texte est introuvable. Reviens à la bibliothèque et ouvre le document depuis sa fiche.</p>';return}$('rayons').innerHTML='';const tt=CT[c],el=$('acorps');q=decodeURIComponent(q||'');el.innerHTML=`<section class="art0">${formA(c,q)}</section><div id="ares"><p style="margin-top:24px">Ouverture du texte…</p></div>`;brF();
let T;try{T=await textes(c)}catch(e){delete TX[c];$('ares').innerHTML='<p style="margin-top:24px">Le texte ne s\'est pas chargé. Vérifie ta connexion, puis relance la recherche.</p>';return}
const res=$('ares');if(!res||mt!==tour)return;const ver=E(tt.v||'');$('btx').textContent=tt.t;
const k=T.findIndex(a=>a[0]===q.toLowerCase());
if(k>=0){const a=T[k],n=x=>nomA(x[0]);res.innerHTML=`<article class="txa" style="margin-top:32px"><span class="nt">${E(tt.t)}</span><h1>${a[0]==='texte'?'Le texte':'Article '+n(a)}</h1>${a[3]?`<h2 style="margin-top:10px">${E(a[3])}</h2>`:''}<div class="tx" data-ar="${c}|${a[0]}"></div>${proprio?`<p><button class="btn" data-ma="${c}|${a[0]}">Modifier cet article</button></p>`:''}${a[2]?`<p class="av">${E(a[2])}</p>`:''}<div class="row">${k?`<a class="btn" href="#article-${c}-${T[k-1][0]}">Article ${n(T[k-1])}</a>`:''}${k<T.length-1?`<a class="btn" href="#article-${c}-${T[k+1][0]}">Article ${n(T[k+1])}</a>`:''}</div><p class="nt" style="margin-top:22px">${ver} <a href="#article-${c}">Voir le plan du texte</a></p></article>`;res.querySelector('.tx').innerHTML=paras(a[1]);const an=annoDe(c,a[0]);if(an)res.querySelector('.tx').insertAdjacentHTML('afterend','<h2 style="font-size:24px;margin:30px 0 14px">L\'article annoté</h2>'+annoH(an));return}
const w=mots(q),R0=/^\d/.test(q)?{l:[],tous:true}:trouve(T,q,a=>lisse(a[3]+' '+a[1]),a=>lisse(a[3])),l=q?R0.l:[];
if(!q){const pl=T.map((a,k)=>(a[4]||[]).map(z=>`<li class="n${z[0]}"><a href="#lire-${c}-${k}"><span>${E(z[1])}</span><small>${a[0]==='texte'?'':'art. '+(a[0]==='1'?'1er':nomA(a[0]))}</small></a></li>`).join('')).join('');
const urlPdf=pdfDeCode(c,tt),nomPdf=urlPdf?urlPdf.split('/').pop():c+'.pdf';
res.innerHTML=`<div style="margin-top:32px"><p>${E(tt.s?tt.s+'. ':'')}${T.length>1?T.length+' articles. ':''}${ver}</p><div class="tete">${T.length?`<a class="btn f" href="#lire-${c}-0">Lire depuis le début</a>`:''}${urlPdf?`<a class="btn" href="${E(urlPdf)}" target="_blank" rel="noopener">Ouvrir le PDF</a><a class="btn" href="${E(urlPdf)}" download="${E(nomPdf)}" data-export-text="${E(c)}" rel="noopener">Télécharger le PDF</a>`:`<button type="button" class="btn" data-export-text="${E(c)}">Télécharger le PDF</button>`}</div>${urlPdf?`<details class="fiche" style="margin:18px 0 26px"><summary><span>Aperçu PDF sur cette page</span><span aria-hidden="true">+</span></summary><div class="in"><p class="aide" style="margin-bottom:10px">Sur téléphone, préfère le bouton <b>Ouvrir le PDF</b> ci-dessus pour un défilement plus fluide.</p><iframe title="${E(tt.t)}" src="${E(urlPdf)}#toolbar=1&navpanes=0&view=FitH" style="width:100%;height:min(78vh,920px);min-height:460px;border:1px solid var(--line);border-radius:12px;background:#fff" loading="lazy"></iframe></div></details>`:''}${pl?`<ul class="plan">${pl}</ul>`:''}</div>`;return}
res.innerHTML=l.length?`<p class="nb">${l.length} article${l.length>1?'s':''} de ce texte${l.length>30?', les 30 premiers sont affichés':''}${R0.tous?'':'. Aucun ne contient tous ces mots, voici les plus proches'}</p><ul class="tr0">${l.slice(0,30).map(a=>{const p=plat(a[1]),o=Math.max(0,Math.min(...analyse(q).f.map(z=>p.indexOf(z)).filter(z=>z>=0).concat(9e9))%9e9-70);return `<li><a href="#article-${c}-${a[0]}"><b>Article ${a[0]==='1'?'premier':a[0]}${a[3]?'. '+E(a[3]):''}</b><small>${o?'… ':''}${a[1].slice(o,o+210).replace(/[<>&]/g,'')}…</small></a></li>`}).join('')}</ul>`:`<p style="margin-top:24px">${/^\d/.test(q)?'Cet article ne figure pas dans cette édition. Il a pu être abrogé ou remplacé, par exemple par un Acte uniforme de l\'OHADA.':'Rien pour cette recherche dans ce texte.'} Essaie un autre mot, ou choisis un autre code.</p>`}
D.biblio.forEach(x=>x.l.forEach(z=>RS.push({ty:'Texte de loi',t:z.t,h:'article-'+z.k,nv:'Bibliothèque',c:'',m:x.t,x:plat([z.c,z.t,z.d].join(' ')+' '+x.t+' texte loi code')})));const RS0=()=>RS.length=RSN;let RSN=0;
let typ='';
const typs=()=>{const h='<button class="tout" data-y="">Tout</button>'+Object.keys(TI).filter(k=>k==='Audio'||RS.some(x=>x.ty===k)).map(k=>`<button data-y="${k}">${pas(TI[k])}${PL[k]||k}</button>`).join('');if($('tyb')._h!==h){$('tyb')._h=h;$('tyb').innerHTML=h}};
$('tyb').onclick=e=>{const b=e.target.closest('[data-y]');if(!b)return;typ=b.dataset.y;chercher()};
const mots=v=>plat(v).split(/\s+/).map(z=>/^articles?$/.test(z)?'art':z).filter(z=>z.length>1&&!['la','le','les','de','du','des','un','une','et','en'].includes(z));
D.arrets.forEach((a,i)=>RS.push({ty:'Décision',t:a.t,h:'bibliotheque-jurisprudence-'+i,nv:'Bibliothèque',c:'',m:`Cour suprême, ${a.d}`,g:a.m,x:plat(Object.values(a).join(' ')+' decision arret jurisprudence')}));D.expliques.forEach(z=>RS.push({ty:'Article expliqué',g:D.noms[z.c],t:z.r.replace(' (extrait)',''),h:`article-${z.c}-${z.n}`,nv:'Bibliothèque',c:'',m:'Les articles expliqués',x:plat(z.r+' explique '+z.x.flat().join(' ')+' '+z.t)}));RSN=RS.length;
const VIDE=new Set('la le les l de du des d un une et en au aux a ou sur pour par dans avec sans ce ces cet cette que qui quoi quel quelle quels quelles est sont etre c s j n m t y il elle on je tu nous vous me moi mon ma mes ton ta tes son sa ses leur cherche chercher trouver trouve veux voudrais besoin avoir ai as donne donner montre voir lire faire fait comment pourquoi quand svp stp merci bonjour chose quelque truc concernant propos selon entre plus tout tous toute toutes'.split(' ')),FAIBLE=new Set('droit droits senegalais senegalaise senegal matiere notion definition explication explique expliquer revision reviser ressource ressources document documents pdf licence annee semestre art article articles difference exemple exemples regle regles base bases important examen'.split(' ')),
GENRE={fiche:['Fiche de cours'],cour:['Fiche de cours'],lecon:['Fiche de cours'],resume:['Fiche de cours'],flashcard:['Flashcards'],carte:['Flashcards','Carte mentale'],mentale:['Carte mentale'],schema:['Carte mentale'],quiz:['Quiz'],qcm:['Quiz'],question:['Quiz'],exercice:['Quiz','Cas pratique'],cas:['Cas pratique'],pratique:['Cas pratique'],methode:['Méthode'],methodologie:['Méthode'],loi:['Texte de loi'],texte:['Texte de loi'],code:['Texte de loi'],decret:['Texte de loi'],arret:['Décision'],decision:['Décision'],jurisprudence:['Décision'],jugement:['Décision'],doctrine:['Article de doctrine']},
SYN={bail:['loyer'],loyer:['bail'],mariage:['epou','divorce'],epoux:['mariage','conjoint'],heritage:['succession'],heritier:['succession'],enfant:['filiation','paternite'],vendre:['vente'],achat:['vente'],acheter:['vente'],licenciement:['travail'],employe:['travail'],emploi:['travail'],societe:['commercia'],entreprise:['societe'],dommage:['responsabilite'],accident:['responsabilite'],tromperie:['dol'],menace:['violence'],crime:['penal'],vol:['penal'],terrain:['immeuble'],maison:['immeuble'],dette:['obligation'],argent:['paiement'],source:['norme']};
const rac=z=>/\d/.test(z)||z.length<4?z:z.replace(/(aux)$/,'al').replace(/(s|x)$/,''),lisse=x=>' '+plat(x).replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ')+' ';
const proche=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x===y.slice(1)||x.slice(1)===y||(x.length>1&&x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))};
const analyse=q=>{const W=lisse(q).trim().split(' ').filter(z=>z&&!VIDE.has(z)),g=new Set(),f=[],faib=[];W.forEach(z=>{const y=rac(z);if(GENRE[y]){GENRE[y].forEach(t=>g.add(t));faib.push(y)}else if(FAIBLE.has(z)||FAIBLE.has(y))faib.push(y);else if(y.length>1||/\d/.test(y))f.push(y)});return{f:[...new Set(f)],faib:[...new Set(faib)],g,ph:W.join(' ')}};
const a1=(x,z)=>/^\d+$/.test(z)?x.includes(' '+z+' '):x.includes(' '+z);
const touche=(x,z)=>a1(x,z)?1:(SYN[z]||[]).some(y=>a1(x,y))?.6:z.length>4&&!/\d/.test(z)&&x.split(' ').some(y=>y.length>3&&(proche(z,y)||proche(z,rac(y))))?.7:0;
const trouve=(L,q,tx,ti)=>{const A=analyse(q),mt=A.f.length?A.f:A.faib;if(!mt.length)return{l:L.slice(),A,tous:true};const N=L.map((o,i)=>{const x=tx(o),t=ti(o);let n=0,v=0,h=0;for(const z of mt){const k=touche(x,z);if(k){n++;const d=a1(t,z);h+=d;v+=k*2+(d?5:0)}}if(!h&&/^(Quiz|Flashcards|Carte mentale)$/.test(o.ty))v-=1.5;if(h&&o.ty==='Texte de loi')v+=3;if(A.f.length)o._h=h;if(A.f.length)for(const z of A.faib)if(a1(t,z))v+=.5;if(A.ph.length>4&&t.includes(' '+A.ph))v+=6;return{o,i,n,v}}).filter(z=>z.n);const mx=Math.max(0,...N.map(z=>z.n));return{l:N.filter(z=>z.n>=(mt.length>2&&mx>1?mx-1:mx)).sort((a,b)=>b.n*3+b.v-a.n*3-a.v||a.i-b.i).map(z=>z.o),A,tous:mx===mt.length}};
const xRS=o=>o._x||=lisse(o.x+' '+o.m+' '+(o.g||'')),tRS=o=>o._t||=lisse(o.t+' '+(o.nv==='Bibliothèque'?'':o.m)+' '+(o.g||''));
const NC=[[/procedure penale/,'cpp'],[/procedure civile/,'cpc'],[/cocc|obligation/,'cocc'],[/constitution/,'constitution'],[/famille/,'famille'],[/penal/,'penal'],[/donnees/,'donnees'],[/traite/,'traite'],[/societe|auscgie/,'auscgie'],[/commercial|audcg/,'audcg']];
const direct=q=>{const p=lisse(q),n=p.match(/ (?:art|article|articles) (\d+) /)||(NC.some(z=>z[0].test(p))&&p.match(/ (\d+) /));if(!n)return'';const c=NC.find(z=>z[0].test(p)),l=c?[c[1]]:['cocc','constitution','famille','penal'];return `<div class="dir"><b>Ouvrir l'article ${n[1]}</b>${l.map(k=>`<a class="btn" href="#article-${k}-${n[1]}">${E(D.noms[k]||CT[k]?.c||k)}</a>`).join('')}</div>`};
function chercher(){typs();document.querySelectorAll('[data-y]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===typ));const q0=$('q').value.trim(),nl=lisse(q0).match(/ (?:l|licence |licence)([1-9]) /),n=$('fn').value||(nl?'Licence '+nl[1]:''),q=q0.replace(/\b(l|licence) ?[1-9]\b/ig,' ').trim(),B=RS.filter(o=>(!n||o.nv.startsWith(n)||n==='Licence 3'&&o.nv.startsWith('Licence 3'))&&(!typ||o.ty===typ));
let {l,A,tous}=trouve(B,q,xRS,tRS),msg='';const gen=[...A.g];
if(q&&!typ&&gen.length){const nom=o=>lisse(o.ty+' '+o.t),pt=o=>A.faib.filter(z=>a1(nom(o),z)).length+(A.g.has(o.ty)?1:0);if(!A.f.length){const k=B.filter(o=>A.g.has(o.ty));if(k.length)l=k.map((o,i)=>[o,pt(o),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(z=>z[0])}else{const k=l.filter(o=>A.g.has(o.ty)&&o._h);if(k.length)l=k.concat(l.filter(o=>!k.includes(o)));else if(l.length)msg=`Pas encore de ${gen.map(z=>z.toLowerCase()).join(' ni de ')} consacrée à ce sujet. Voici ce qui en parle.`.replace(/consacrée(?= à)/,/fiche|carte|méthode|décision/i.test(gen[0])?'consacrée':'consacré')}}
if(q&&l.length&&!tous&&!msg)msg='Rien ne contient tous ces mots. Voici ce qui s\'en rapproche le plus.';
$('nb').textContent=l.length?`${l.length} ressource${l.length>1?'s':''}. ${msg}`:'Rien pour cette recherche. Essaie avec un seul mot, ou retire un filtre.';
if(!q&&typ)l.sort((a,b)=>(a.g||'').localeCompare(b.g||'','fr')*(typ==='Décision'));const G=new Map();l.forEach(o=>{const k=o.nv!=='Bibliothèque'?(o.nv==='Méthodologie'?'Méthodologie générale':o.m):typ&&o.g?o.g:PL[o.ty]||o.ty;G.has(k)||G.set(k,[]);G.get(k).push(o)});
$('rs').innerHTML=(q?direct(q):'')+[...G].map(([g,a])=>{const bi=a[0].nv==='Bibliothèque',cp=bi&&!typ&&a.length>6,v=cp?a.slice(0,5):a;return `<section class="gr ${a[0].c}"><h2>${E(g)}<small>${/^Lic/.test(a[0].nv)?a[0].nv+', ':''}${a.length}</small></h2><ul class="rs">${v.map(o=>`<li><a href="#${o.h}">${pas(TI[o.ty])}<span><b>${E(o.t)}</b><small>${bi?E(o.ty==='Décision'?[o.g,o.m].filter(Boolean).join(', '):o.m):o.ty}</small></span>${bi?'':'<span class="pay g">Gratuit</span>'}</a></li>`).join('')}</ul>${cp?`<button class="btn" style="margin-top:14px" data-vt="${a[0].ty}">Voir les ${a.length}</button>`:''}</section>`}).join('')}
$('rs').addEventListener('click',e=>{const b=e.target.closest('[data-vt]');if(b){typ=b.dataset.vt;chercher();$('tyb').scrollIntoView({block:'center'})}});
['q','fn'].forEach(i=>$(i).addEventListener('input',chercher));
$('fch').onsubmit=e=>{e.preventDefault();$('q').value=$('q0').value;$('fn').value='';typ='';location.hash='ressources'};

const resOf=k=>{S.resume||={};return S.resume[k]||(S.resume[k]={})};
const saveRes=()=>{try{save()}catch(err){console.warn('ADeL',err)}};
function saveQzRes(){const r=resOf(m);if(qz&&qz.i<qz.l.length&&nivQ!=null)r.quiz={nivQ,qz};else delete r.quiz;saveRes()}
function saveFcRes(){const r=resOf(m);if(fc&&fc.i<fc.l.length)r.fc={pqt,l:fc.l,i:fc.i};else delete r.fc;saveRes()}
function saveCasRes(){const r=resOf(m);r.cas={casI,vus};saveRes()}
function saveCmRes(){const r=resOf(m);r.cm=[...ferme];saveRes()}
function fiche(x,i){const ax=D.annote[m]?.[i+1],an=ax&&annoDe(...ax);if(!x.f)return `<div class="off"><span class="n">${i+1}</span>${x.t}<em>En préparation</em></div>`;const f=x.f;
return `<details class="fiche" ${i?'':'open'}><summary><span class="n">${i+1}</span><span>${x.t}</span><span aria-hidden="true">+</span></summary><div class="in">${f.idee?`<p class="idee">${f.idee}</p>`:''}${an?annoH(an):''}${f.html||''}${f.compare?`<table><thead><tr>${f.compare[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${f.compare.slice(1).map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`:''}${f.blocs.map(b=>`<div><h3><mark>${b[0]}</mark></h3><ul>${b[1].map(l=>`<li>${l}</li>`).join('')}</ul></div>`).join('')}${f.piege?`<p class="pg"><b>L'erreur à éviter</b>${f.piege}</p>`:''}${f.refs?`<p class="ref">Textes : ${f.refs}</p>`:''}<div class="f-pdf-row"><button type="button" class="f-pdf-btn" data-pdf="${i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg><span>Télécharger en PDF</span></button></div></div></details>`}

let pqt='';const jeuF=()=>D[m].cartes.map((c,i)=>i).filter(i=>!pqt||(D[m].cartes[i][0]==='Article du COCC')===(pqt==='a'));
function newFc(rev){const all=jeuF(),rg=i=>S.su[m+i]==null?0:S.su[m+i]===0?1:2;const l=rev?mix(all.filter(i=>S.su[m+i]===0)):mix(all).sort((a,b)=>rg(a)-rg(b));fc={l:(l.length?l:all).slice(0,15),i:0,b:false}}
function drawFc(){const all=jeuF(),su=all.filter(i=>S.su[m+i]===1).length,re=all.filter(i=>S.su[m+i]===0).length,ch=MAT[m]?'':`<div class="pcs" role="group" aria-label="Paquet" style="margin:0">${[['','Tout'],['n','Notions'],['a','Articles']].map(z=>`<button data-pq="${z[0]}" aria-pressed="${pqt===z[0]}">${z[1]}</button>`).join('')}</div>`;
if(fc.i>=fc.l.length){$('corps').innerHTML=`<div class="fc">${ch}<h2>Série terminée</h2><p style="margin:14px 0">${su} cartes sues sur ${all.length}, ${re} à revoir.</p><div class="row">${re?'<button class="btn f" data-a="rev">Reprendre les cartes à revoir</button>':''}<button class="btn ${re?'':'f'}" data-a="tout">Quinze autres cartes</button></div></div>`;return}
const c=D[m].cartes[fc.l[fc.i]];
const mixBtn=`<button type="button" class="fc-mix-btn" data-a="mix" aria-label="Mélanger" title="Mélanger"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/></svg></button>`;
$('corps').innerHTML=`<div class="fc"><div class="q-top">${ch}<div class="fc-tools">${mixBtn}</div></div><div class="bar"><span>Carte ${fc.i+1} / ${fc.l.length}</span>${re?`<button data-a="rev">À revoir (${re})</button>`:''}<span>${su} / ${all.length} sues</span></div><button class="card ${fc.b?'b':''}" data-a="flip" id="fcard"><small>${c[0]}</small><span>${fc.b?c[2]:c[1]}</span><small>${fc.b?(c[3]||'Toucher pour revoir la question'):'Toucher pour voir la réponse'}</small></button><div class="row">${fc.b?'<button data-a="non">À revoir</button><button class="btn f" data-a="oui">Je savais</button>':`<button data-a="prev" ${fc.i?'':'disabled style="opacity:.4"'}>Précédente</button><button data-a="next">Passer</button>`}</div></div>`}

const COU=['#2456e6','#d9048e','#00804a','#d14b00','#7b2ff2','#0a7690'];
function fete(n){const b=document.createElement('div');b.className='cfb';b.innerHTML=Array.from({length:n},()=>`<i style="left:${Math.random()*100}%;background:${['#ffe600','#db1420','#2456e6','#00a35c','#d9048e','#ff8a00'][Math.random()*6|0]};--x:${(Math.random()*240-120)|0}px;--r:${(Math.random()*1400-700)|0}deg;animation-duration:${(1.8+Math.random()*2).toFixed(2)}s;animation-delay:${(Math.random()*.7).toFixed(2)}s"></i>`).join('');document.body.append(b);setTimeout(()=>b.remove(),4800)}
let ferme=new Set(),cle='',vueC=null,finC=null;
const fmtCM=raw=>{
  const lines=String(raw||'').replace(/\r/g,'').replace(/art\. /g,'art.\u00a0').split('\n');
  return lines.map(line=>{
    let x=E(line)
      .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
      .replace(/==(.+?)==/g,'<mark class="cm-hl">$1</mark>');
    if(/^\s*[-•]\s+/.test(line))return `<span class="cm-li">${x.replace(/^\s*[-•]\s+/,'')}</span>`;
    return x;
  }).join('<br>');
};
function carteM(R){
if(!Array.isArray(R[1]))R[1]=[];
const ensureMeta=()=>{if(!R[2]||typeof R[2]!=='object')R[2]={shapes:{},notes:[]};if(!R[2].shapes)R[2].shapes={};if(!Array.isArray(R[2].notes))R[2].notes=[];return R[2]};
const getShape=id=>(R[2]?.shapes?.[id])||'round';
if(cle!==R[0]){cle=R[0];const savedCm=resOf(m).cm;ferme=Array.isArray(savedCm)?new Set(savedCm):new Set(['r',...R[1].flatMap((b,i)=>[''+i,...b[1].map((_,j)=>i+'.'+j)])]);vueC=null}
const canEdit=typeof proprio!=='undefined'&&proprio;
let cmEdit=false,selId=null,selNote=null,snap=null,dragNote=null;
$('corps').innerHTML=`<div class="cml"><div class="cm" id="cm">
  <div class="cmb"><button data-z="1.25" aria-label="Agrandir">+</button><button data-z=".8" aria-label="Réduire">−</button><button class="lg" data-z="d">Tout déplier</button><button class="lg" data-z="p">Plein écran</button>${canEdit?'<button class="lg" data-z="edit">Modifier</button>':''}</div>
  <div class="cm-ebar" id="cm-ebar">
    <button type="button" data-e="add-b">+ Branche</button>
    <button type="button" data-e="add-n">+ Post-it</button>
    <button type="button" class="ok" data-e="save">Publier</button>
    <button type="button" class="ghost" data-e="cancel">Retour</button>
  </div>
  <button type="button" class="cm-open-btn" data-z="p">Explorer en plein écran</button>
  <div class="cm-rot-tip" id="cm-rot-tip" role="status">Astuce : tourne ton téléphone en paysage pour mieux explorer</div>
  <div class="toile" id="toile"></div>
  <div class="cm-edraw" id="cm-edraw" aria-live="polite">
    <div class="cm-edraw-top"><span id="cm-ed-title">Élément sélectionné</span><button type="button" class="croix" id="cm-ed-x" aria-label="Fermer" style="min-width:30px;min-height:30px;padding:0;font-size:15px">✕</button></div>
    <div class="cm-edraw-fmt" id="cm-ed-fmt">
      <button type="button" data-fmt="b" title="Gras"><b>B</b></button>
      <button type="button" data-fmt="hl" title="Surligner">Surligner</button>
      <button type="button" data-fmt="li" title="Puces">• Liste</button>
      <select id="cm-ed-shape" aria-label="Forme"><option value="round">Arrondi</option><option value="rect">Rectangle</option><option value="pill">Pilule</option></select>
      <select id="cm-ed-ncol" aria-label="Couleur du post-it" hidden><option value="yellow">Jaune</option><option value="pink">Rose</option><option value="green">Vert</option><option value="blue">Bleu</option></select>
      <input type="color" id="cm-ed-bcol" aria-label="Couleur de la branche" value="#2456e6" hidden style="width:36px;height:34px;padding:1px;border:1.5px solid var(--line);border-radius:7px;cursor:pointer">
    </div>
    <textarea id="cm-ed-ta" placeholder="Écris ton texte ici..."></textarea>
    <div class="cm-edraw-act">
      <button type="button" id="cm-ed-child">+ Sous-bulle</button>
      <button type="button" class="del" id="cm-ed-del">Supprimer</button>
    </div>
  </div>
</div></div><p class="cma">Touche le titre du cours pour commencer, puis chaque bulle pour développer ou replier. Fais glisser la carte pour te déplacer.</p>`;
const cm=$('cm'),t=$('toile'),edraw=$('cm-edraw'),edTa=$('cm-ed-ta'),edTitle=$('cm-ed-title'),edShape=$('cm-ed-shape'),edNCol=$('cm-ed-ncol'),edBCol=$('cm-ed-bcol'),edChild=$('cm-ed-child'),edDel=$('cm-ed-del');
const dessine=()=>{
  const H=[],nd=(cls,x,i)=>`<${cls!=='f'||cmEdit?'button':'div'} class="nd ${cls}${ferme.has(i)?' plie':''}${selId===i?' cm-sel':''}" data-n="${i}" data-shape="${getShape(i)}" ${x.c?`data-c="${x.c}" aria-expanded="${!ferme.has(i)}"`:''} style="--t:${x.k||''}">${fmtCM(x.t)}</${cls!=='f'||cmEdit?'button':'div'}>`;
  H.push(nd('n0',{t:R[0],c:R[1].length},'r'));
  const RR=ferme.has('r')?[]:R[1];
  RR.forEach((b,i)=>{
    const k=b[2]||COU[i%6];
    H.push(nd('b1',{t:b[0],k,c:b[1].length},''+i));
    if(!ferme.has(''+i))b[1].forEach((s,j)=>{
      H.push(nd('b2',{t:s[0],k,c:s[1].length},i+'.'+j));
      if(!ferme.has(i+'.'+j))s[1].forEach((f,q)=>H.push(nd('f',{t:f,k},i+'.'+j+'.'+q)));
    });
  });
  const notes=Array.isArray(R[2]?.notes)?R[2].notes:[];
  const notesH=notes.map(nt=>`<div class="cm-note c-${E(nt.color||'yellow')}${selNote===nt.id?' cm-sel':''}" data-note="${E(nt.id)}" style="left:${+nt.x||0}px;top:${+nt.y||0}px">${fmtCM(nt.text||'Post-it')}</div>`).join('');
  t.innerHTML='<svg class="li" aria-hidden="true"></svg>'+H.join('')+notesH;
  const el=i=>t.querySelector(`[data-n="${i}"]`),M=i=>{const e=el(i);return{e,w:e.offsetWidth,h:e.offsetHeight}};
  const N=RR.length,mi=Math.ceil(N/2),arb=RR.map((b,i)=>{
    const n=M(''+i);
    n.f=ferme.has(''+i)?[]:b[1].map((s,j)=>{
      const mm=M(i+'.'+j);
      mm.f=ferme.has(i+'.'+j)?[]:s[1].map((_,q)=>M(i+'.'+j+'.'+q));
      mm.H=Math.max(mm.h,mm.f.reduce((a,z)=>a+z.h+7,-7));
      return mm;
    });
    n.H=Math.max(n.h,n.f.reduce((a,z)=>a+z.H+20,-20));
    n.k=b[2]||COU[i%6];
    return n;
  });
  const r0=M('r'),P=[];
  const li=(x1,y1,x2,y2,k,w)=>{const d=(x2-x1)*.5;P.push(`<path d="M${x1} ${y1}C${x1+d} ${y1} ${x2-d} ${y2} ${x2} ${y2}" style="--t:${k};stroke-width:${w}"/>`)};
  let ymin=-r0.h/2,ymax=r0.h/2,xm=r0.w/2;
  const pose=(n,x,y,s)=>{n.e.style.left=(s>0?x:x-n.w)+'px';n.e.style.top=(y-n.h/2)+'px';xm=Math.max(xm,Math.abs(x)+n.w)};
  [[arb.slice(0,mi),1],[arb.slice(mi),-1]].forEach(([l,s])=>{
    if(!l.length)return;
    let y=-l.reduce((a,z)=>a+z.H+46,-46)/2;
    const x1=r0.w/2+84,W1=Math.max(...l.map(z=>z.w)),x2=x1+W1+62,W2=Math.max(0,...l.flatMap(z=>z.f.map(q=>q.w))),x3=x2+W2+46;
    l.forEach(n=>{
      const c=y+n.H/2;ymin=Math.min(ymin,y);ymax=Math.max(ymax,y+n.H);
      pose(n,s*x1,c,s);li(s*(r0.w/2-14),0,s*x1,c,n.k,9);
      let yy=c-n.f.reduce((a,z)=>a+z.H+20,-20)/2;
      n.f.forEach(mm=>{
        const cmY=yy+mm.H/2;pose(mm,s*x2,cmY,s);li(s*(x1+n.w-4),c,s*x2,cmY,n.k,5);
        let y3=cmY-mm.f.reduce((a,z)=>a+z.h+7,-7)/2;
        mm.f.forEach(f=>{pose(f,s*x3,y3+f.h/2,s);li(s*(x2+mm.w-3),cmY,s*x3,y3+f.h-1.5,n.k,2.6);y3+=f.h+7});
        yy+=mm.H+20;
      });
      y+=n.H+46;
    });
  });
  r0.e.style.left=-r0.w/2+'px';r0.e.style.top=-r0.h/2+'px';
  t.querySelector('svg').innerHTML=P.join('');
  t.insertAdjacentHTML('beforeend',prof('clin'));
  const pf=t.querySelector('.prf');pf.style.left='-56px';pf.style.top=(-r0.h/2-112)+'px';
  return{x:xm,h0:Math.min(ymin,-r0.h/2-112),h1:ymax};
};
let B=dessine(),v=vueC;
const app=()=>{t.style.transform=`translate(${v.x}px,${v.y}px) scale(${v.z})`;vueC=v};
const tout=d=>{if(d){t.style.transition='transform .35s';setTimeout(()=>t.style.transition='',380)}const w=cm.clientWidth,h=cm.clientHeight-70,z=Math.min((w-28)/(2*B.x),(h-16)/(B.h1-B.h0),1.15);v={z,x:w/2,y:z*(B.h1-B.h0)<h*.8?92-z*B.h0:70+h/2-z*(B.h0+B.h1)/2};app()};
const zoom=(k,cx,cy)=>{const z=Math.max(.2,Math.min(2.4,v.z*k)),q=z/v.z;v={z,x:cx-(cx-v.x)*q,y:cy-(cy-v.y)*q};app()};
const lib=()=>{const x=cm.querySelector('[data-z=d]');if(x)x.textContent=ferme.size?'Tout déplier':'Tout replier'};
const cadre=i=>{const L=[...t.querySelectorAll('.nd')].filter(n=>i==='r'?!n.classList.contains('f'):n.dataset.n===i||n.dataset.n.startsWith(i+'.')||n.dataset.n==='r'&&cm.clientWidth>=700);if(!L.length)return;const X=L.map(n=>[n.offsetLeft,n.offsetTop,n.offsetLeft+n.offsetWidth,n.offsetTop+n.offsetHeight]),x0=Math.min(...X.map(q=>q[0])),y0=Math.min(...X.map(q=>q[1]))-(i==='r'?90:0),x1=Math.max(...X.map(q=>q[2])),y1=Math.max(...X.map(q=>q[3])),w=cm.clientWidth,h=cm.clientHeight-70,z=Math.max(.42,Math.min((w-28)/(x1-x0),(h-24)/(y1-y0),1.05));t.style.transition='transform .35s';v={z,x:w/2-z*(x0+x1)/2,y:70+h/2-z*(y0+y1)/2};app();setTimeout(()=>t.style.transition='',380)};
if(v)app();else tout();lib();

const closeDrawer=()=>{selId=null;selNote=null;edraw.classList.remove('open');B=dessine()};
const parseId=id=>{if(id==='r')return{lvl:0};const p=id.split('.').map(Number);return{lvl:p.length,i:p[0],j:p[1],q:p[2]}};
const openNodeDrawer=id=>{
  selNote=null;selId=id;
  const info=parseId(id);
  let txt='';
  if(info.lvl===0){txt=R[0];edTitle.textContent='Titre central';edChild.hidden=false;edChild.textContent='+ Branche';edDel.hidden=true;edBCol.hidden=true}
  else if(info.lvl===1){txt=R[1][info.i][0];edTitle.textContent='Branche '+(info.i+1);edChild.hidden=false;edChild.textContent='+ Sous-branche';edDel.hidden=false;edBCol.hidden=false;edBCol.value=R[1][info.i][2]||COU[info.i%6]}
  else if(info.lvl===2){txt=R[1][info.i][1][info.j][0];edTitle.textContent='Sous-branche';edChild.hidden=false;edChild.textContent='+ Point';edDel.hidden=false;edBCol.hidden=true}
  else{txt=R[1][info.i][1][info.j][1][info.q];edTitle.textContent='Point de détail';edChild.hidden=true;edDel.hidden=false;edBCol.hidden=true}
  edShape.hidden=false;edShape.value=getShape(id);
  edNCol.hidden=true;
  edTa.value=txt;
  edraw.classList.add('open');
  B=dessine();
};
const openNoteDrawer=nid=>{
  const meta=ensureMeta(),nt=meta.notes.find(x=>x.id===nid);if(!nt)return;
  selId=null;selNote=nid;
  edTitle.textContent='Post-it';
  edShape.hidden=true;edBCol.hidden=true;edNCol.hidden=false;edNCol.value=nt.color||'yellow';
  edChild.hidden=true;edDel.hidden=false;
  edTa.value=nt.text||'';
  edraw.classList.add('open');
  B=dessine();
};
const wrapSel=(pre,post)=>{
  const s=edTa.selectionStart,e=edTa.selectionEnd,val=edTa.value;
  if(s===e){edTa.value=val.slice(0,s)+pre+'texte'+post+val.slice(e);edTa.selectionStart=s+pre.length;edTa.selectionEnd=s+pre.length+5}
  else{edTa.value=val.slice(0,s)+pre+val.slice(s,e)+post+val.slice(e)}
  edTa.focus();edTa.dispatchEvent(new Event('input'));
};
edraw.querySelector('#cm-ed-x').onclick=closeDrawer;
edraw.querySelectorAll('[data-fmt]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.fmt;
  if(k==='b')wrapSel('**','**');
  else if(k==='hl')wrapSel('==','==');
  else if(k==='li'){
    const s=edTa.selectionStart,val=edTa.value;
    const pre=(s>0&&val[s-1]!=='\n')?'\n- ':'- ';
    edTa.value=val.slice(0,s)+pre+val.slice(s);
    edTa.focus();edTa.dispatchEvent(new Event('input'));
  }
});
edTa.oninput=()=>{
  if(selNote){const nt=ensureMeta().notes.find(x=>x.id===selNote);if(nt)nt.text=edTa.value}
  else if(selId){
    const info=parseId(selId);
    if(info.lvl===0)R[0]=edTa.value;
    else if(info.lvl===1)R[1][info.i][0]=edTa.value;
    else if(info.lvl===2)R[1][info.i][1][info.j][0]=edTa.value;
    else R[1][info.i][1][info.j][1][info.q]=edTa.value;
  }
  B=dessine();
};
edShape.onchange=()=>{if(!selId)return;ensureMeta().shapes[selId]=edShape.value;B=dessine()};
edBCol.oninput=()=>{if(!selId)return;const info=parseId(selId);if(info.lvl===1){R[1][info.i][2]=edBCol.value;B=dessine()}};
edNCol.onchange=()=>{if(!selNote)return;const nt=ensureMeta().notes.find(x=>x.id===selNote);if(nt){nt.color=edNCol.value;B=dessine()}};
edChild.onclick=()=>{
  if(!selId)return;
  const info=parseId(selId);
  if(info.lvl===0){
    const col=COU[R[1].length%6];
    R[1].push(['Nouvelle branche',[['Sous-branche',['Point 1']]],col]);
    ferme.delete('r');
    openNodeDrawer(''+(R[1].length-1));
  }else if(info.lvl===1){
    R[1][info.i][1].push(['Sous-branche',['Point 1']]);
    ferme.delete(''+info.i);
    openNodeDrawer(info.i+'.'+(R[1][info.i][1].length-1));
  }else if(info.lvl===2){
    R[1][info.i][1][info.j][1].push('Nouveau point');
    ferme.delete(info.i+'.'+info.j);
    openNodeDrawer(info.i+'.'+info.j+'.'+(R[1][info.i][1][info.j][1].length-1));
  }
};
edDel.onclick=()=>{
  if(selNote){
    const meta=ensureMeta();meta.notes=meta.notes.filter(x=>x.id!==selNote);closeDrawer();return;
  }
  if(!selId||selId==='r')return;
  if(!confirm('Supprimer cet élément ?'))return;
  const info=parseId(selId);
  if(info.lvl===1)R[1].splice(info.i,1);
  else if(info.lvl===2)R[1][info.i][1].splice(info.j,1);
  else R[1][info.i][1][info.j][1].splice(info.q,1);
  closeDrawer();
};

const enterEdit=()=>{
  if(!canEdit)return;
  snap=JSON.parse(JSON.stringify(R));
  cmEdit=true;
  cm.classList.add('is-edit');
  if(!cm.classList.contains('plein')){
    resetPT();
    cm.classList.add('plein');
    document.body.style.overflow='hidden';
  }
  ferme.delete('r');
  B=dessine();tout();
  bulle('Mode édition actif. Touche une bulle ou un post-it.');
};
const exitEdit=async(save)=>{
  if(save){
    const btn=cm.querySelector('[data-e=save]');if(btn)btn.textContent='Enregistrement...';
    try{
      await enreg(j=>{j.cartesMentales||={};j.cartesMentales[m]=JSON.parse(JSON.stringify(R))},'Carte mentale : '+m);
      bulle('Carte mentale publiée sur GitHub.');
    }catch(err){
      bulle('Erreur lors de la publication.');
      if(btn)btn.textContent='Publier';
      return;
    }
    if(btn)btn.textContent='Publier';
  }else if(snap){
    R.length=0;snap.forEach(x=>R.push(x));
  }
  snap=null;cmEdit=false;selId=null;selNote=null;
  edraw.classList.remove('open');
  cm.classList.remove('is-edit');
  if(save&&cm.classList.contains('plein')){cm.classList.remove('plein');document.body.style.overflow=''}
  const topBtn=cm.querySelector('.cmb [data-z=p]');
  if(topBtn)topBtn.textContent=cm.classList.contains('plein')?'Retour':'Plein écran';
  B=dessine();tout();lib();
};
cm.querySelector('.cm-ebar').onclick=e=>{
  const b=e.target.closest('[data-e]');if(!b)return;
  const k=b.dataset.e;
  if(k==='add-b'){
    const col=COU[R[1].length%6];
    R[1].push(['Nouvelle branche',[['Sous-branche',['Point 1']]],col]);
    ferme.delete('r');
    openNodeDrawer(''+(R[1].length-1));
  }else if(k==='add-n'){
    const meta=ensureMeta();
    const nid='n'+Date.now().toString(36);
    meta.notes.push({id:nid,text:'Note rapide...',x:Math.round((-v.x+cm.clientWidth/2)/v.z)-60,y:Math.round((-v.y+cm.clientHeight/2)/v.z)-40,color:'yellow'});
    openNoteDrawer(nid);
  }else if(k==='save')exitEdit(true);
  else if(k==='cancel')exitEdit(false);
};

const isTouch=()=>matchMedia('(pointer:coarse)').matches;
const rotTip=cm.querySelector('#cm-rot-tip');
let rotDismissed=false;
const majRotTip=()=>{if(!rotTip)return;const show=cm.classList.contains('plein')&&!cmEdit&&isTouch()&&!rotDismissed&&innerHeight>innerWidth;rotTip.classList.toggle('show',show)};
if(rotTip)rotTip.onclick=()=>{rotDismissed=true;majRotTip()};
const PT=new Map();let bouge=0,lastPinch=null;
const resetPT=()=>{PT.clear();lastPinch=null;dragNote=null};
const previewLocked=()=>isTouch()&&!cm.classList.contains('plein')&&!cmEdit;
cm.onpointerdown=e=>{
  if(e.target.closest('.cmb,.cm-ebar,.cm-edraw,.cm-open-btn,.cm-rot-tip'))return;
  if(previewLocked())return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(cmEdit){
    const nel=e.target.closest('.cm-note');
    if(nel){
      const nt=ensureMeta().notes.find(x=>x.id===nel.dataset.note);
      if(nt){dragNote={id:nt.id,x:e.clientX,y:e.clientY,ox:+nt.x||0,oy:+nt.y||0,moved:0};e.stopPropagation();return}
    }
  }
  if(PT.size>=2)return;
  PT.set(e.pointerId,[e.clientX,e.clientY]);
  if(PT.size===1){bouge=0;lastPinch=null}
  else if(PT.size===2){const pts=[...PT.values()];lastPinch=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);bouge=99}
};
cm.onpointermove=e=>{
  if(dragNote){
    const dx=(e.clientX-dragNote.x)/v.z,dy=(e.clientY-dragNote.y)/v.z;
    dragNote.moved+=Math.abs(e.clientX-dragNote.x)+Math.abs(e.clientY-dragNote.y);
    const nt=ensureMeta().notes.find(x=>x.id===dragNote.id);
    if(nt){
      nt.x=Math.round(dragNote.ox+dx);nt.y=Math.round(dragNote.oy+dy);
      const nel=t.querySelector(`[data-note="${nt.id}"]`);
      if(nel){nel.style.left=nt.x+'px';nel.style.top=nt.y+'px'}
    }
    return;
  }
  const p=PT.get(e.pointerId);if(!p)return;
  if(previewLocked()){resetPT();return}
  const dx=e.clientX-p[0],dy=e.clientY-p[1];
  PT.set(e.pointerId,[e.clientX,e.clientY]);
  if(PT.size===1){
    bouge+=Math.abs(dx)+Math.abs(dy);
    v={...v,x:v.x+dx,y:v.y+dy};
    if(bouge>6&&!cm.hasPointerCapture?.(e.pointerId)){try{cm.setPointerCapture(e.pointerId)}catch(err){console.warn('ADeL',err)}}
    app();
  }else if(PT.size===2){
    const pts=[...PT.values()],r=cm.getBoundingClientRect();
    const d=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);
    const mx=(pts[0][0]+pts[1][0])/2-r.left,my=(pts[0][1]+pts[1][1])/2-r.top;
    bouge=99;
    if(lastPinch&&lastPinch>10&&d>10)zoom(d/lastPinch,mx,my);
    lastPinch=d;
  }
};
const upPT=e=>{
  if(dragNote){
    const dn=dragNote;dragNote=null;
    if(dn.moved<8)openNoteDrawer(dn.id);
    return;
  }
  PT.delete(e.pointerId);if(PT.size<2)lastPinch=null;
};
cm.onpointerup=cm.onpointercancel=cm.onlostpointercapture=upPT;
cm.onwheel=e=>{if(e.target.closest('.cm-edraw'))return;if(!e.ctrlKey&&!cm.classList.contains('plein'))return;e.preventDefault();const r=cm.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0022),e.clientX-r.left,e.clientY-r.top)};
cm.onclick=e=>{
  if(e.target.closest('.cm-edraw,.cm-ebar'))return;
  const z=e.target.closest('[data-z]');
  if(z){
    const k=z.dataset.z;
    if(k==='edit'){enterEdit();return}
    if(k==='p'){
      resetPT();
      const on=cm.classList.toggle('plein');
      const topBtn=cm.querySelector('.cmb [data-z=p]');
      if(topBtn)topBtn.textContent=on?'Retour':'Plein écran';const openBtn=cm.querySelector('.cm-open-btn');if(openBtn)openBtn.textContent='Explorer en plein écran';
      document.body.style.overflow=on?'hidden':'';
      if(on)rotDismissed=false;
      majRotTip();
      tout();
    }else if(k==='d'){
      if(ferme.size)ferme.clear();else ferme=new Set(['r',...R[1].flatMap((b,i)=>[''+i,...b[1].map((_,j)=>i+'.'+j)])]);
      saveCmRes();B=dessine();tout();lib();
    }else zoom(+k,cm.clientWidth/2,cm.clientHeight/2);
    return;
  }
  const n=e.target.closest('.nd');
  if(n&&bouge<=6&&!document.body.classList.contains('edite')&&!previewLocked()){
    const i=n.dataset.n;
    if(cmEdit){openNodeDrawer(i);return}
    if(!n.matches('button.nd'))return;
    ferme.has(i)?ferme.delete(i):ferme.add(i);saveCmRes();B=dessine();const mm=t.querySelector(`[data-n="${i}"]`);lib();
    if(cm.clientWidth>=700&&(cm.clientHeight-86)/(B.h1-B.h0)>.5)tout(1);else cadre(i);
    mm?.focus({preventScroll:true});
  }
};
finC?.();
document.fonts?.ready.then(()=>{if(document.contains(cm)&&!bouge){B=dessine();if(cm.clientWidth>=700)tout()}});
const re=()=>{resetPT();majRotTip();if(document.contains(cm)&&cm.clientWidth)tout()};
const vis=()=>{if(document.hidden)resetPT()};
addEventListener('resize',re);addEventListener('orientationchange',re);document.addEventListener('visibilitychange',vis);
const esc=e=>{if(e.key==='Escape'&&cmEdit){exitEdit(false);return}if(e.key==='Escape'&&cm.classList.contains('plein'))cm.querySelector('.cmb [data-z=p]')?.click()};
addEventListener('keydown',esc);
finC=()=>{removeEventListener('resize',re);removeEventListener('orientationchange',re);document.removeEventListener('visibilitychange',vis);removeEventListener('keydown',esc);document.body.style.overflow=''}}
const NV=[[1,'Les bases','Les définitions et les règles à connaître.'],[2,'Approfondir','Des situations courtes à résoudre.'],[3,'Aller plus loin','Des points précis, parfois absents des fiches.'],[4,'Texte en main','Reconnaître un article du COCC à sa lecture.'],[0,'Tout mélanger','Dix questions prises dans tous les niveaux.']];let nivQ=null;
const banq=n=>D[m].quiz.filter(q=>!n||(q[3]||1)===n).map(q=>({q:q[0],r:q[1][0],o:q[1],e:q[2],n:q[3]||1})),su1=l=>l.filter(x=>S.q[clq(x)]===1).length;
function newQz(){if(nivQ==null){qz=null;return}const rg=x=>S.q[clq(x)]==null?0:S.q[clq(x)]===0?1:2;const l=mix(banq(nivQ)).sort((a,b)=>rg(a)-rg(b)).slice(0,10);qz={l:mix(l).map(x=>({...x,o:mix(x.o)})),i:0,s:0,c:null,sel:null,ko:[]}}
function choixQz(){$('corps').innerHTML=`<div style="max-width:980px"><h2>Choisis ton niveau</h2><p style="margin-top:8px">Chaque série compte dix questions. Celles que tu n'as jamais vues passent d'abord, puis celles que tu as manquées.</p><div class="nvx">${NV.map(v=>{const l=banq(v[0]),k=su1(l);return l.length?`<button data-niv="${v[0]}" class="${v[0]?'':'ms'}"><b>${v[1]}</b>${v[2]}<div class="pr"><i style="width:${k/l.length*100}%"></i></div><small>${k} réussie${k>1?'s':''} sur ${l.length}</small></button>`:''}).join('')}</div></div>`}
function drawQz(){if(!qz){choixQz();return}const T=qz.l.length;
if(qz.i>=T){delete resOf(m).quiz;save();
const p=qz.s/T,F=p===1?['bravo','Sans faute !',"Félicitations, tu maîtrises cette série. Le cas pratique t'attend."]:p>=.8?['bravo','Félicitations !',"Très beau score. Tu peux passer au cas pratique."]:p>=.5?['clin','Bien joué !',"La moyenne est là. Reprends les questions ci-dessous et tu passeras la barre des 80 %."]:['ok','Courage !',"Le verdict n'est pas définitif : relis les fiches, puis fais appel. Chaque essai compte."];if(p>=.8&&!qz.f){qz.f=1;fete(150)}
$('corps').innerHTML=`<div class="fc"><div class="fini">${prof(F[0])}<div><div class="sc">${qz.s}/${T}</div><h2>${F[1]}</h2><p>${F[2]}</p></div></div><h2 style="margin:12px 0 18px">${qz.ko.length?'À reprendre avant le prochain essai':'Aucune erreur sur cette série'}</h2>${qz.ko.map(x=>`<div class="st"><h3>${x.q}</h3><p><mark>${x.r}</mark></p><p style="margin-top:6px">${x.e}</p></div>`).join('')}<div class="row"><button class="btn f" data-a="again">Dix autres questions</button><button data-a="niv">Changer de niveau</button><a class="btn" href="#${m}-fiches">Revoir les fiches</a></div></div>`;return}
const x=qz.l[qz.i],d=qz.c!=null,sel=qz.sel;
const optHtml=(o,i)=>{
  const isOk=d&&o===x.r,isKo=d&&i===qz.c&&o!==x.r,isSel=!d&&i===sel;
  const cls=isOk?'ok':isKo?'ko':isSel?'sel':'';
  const mark=isOk?'✓':isKo?'✕':'';
  return `<button type="button" class="o ${cls}" data-o="${i}" aria-pressed="${isSel}" ${d?'disabled':''}><span class="q-rad" aria-hidden="true">${mark}</span><span class="q-txt">${o}</span></button>`;
};
const actHtml=d
  ?`<button type="button" class="btn f btn-next" data-a="qn" id="qn">${qz.i+1<T?'Question suivante':'Voir le résultat'}</button>`
  :`<button type="button" class="btn f btn-next" data-a="qval" id="qval" ${sel==null?'disabled':''}>Valider</button>`;
$('corps').innerHTML=`<div class="fc q"><div class="q-top"><div class="bar" style="margin:0;flex:1 1 auto"><span>Question ${qz.i+1} sur ${T} · ${qz.s} juste${qz.s>1?'s':''}</span><button type="button" data-a="niv" style="margin-left:auto;min-height:30px;padding:2px 10px;border:1.5px solid var(--line);border-radius:99px;background:transparent;color:var(--soft);font:700 12.5px 'Atkinson Hyperlegible',sans-serif;cursor:pointer">Niveaux</button></div></div><div class="pr"><i style="width:${(qz.i+(d?1:0))/T*100}%"></i></div><div class="q-card"><p class="cs">${x.n===4?'De quoi parle cet article du COCC ?':'Question '+(qz.i+1)}</p><h2 class="${x.q.length>150?'lg':''}">${x.q}</h2></div><div class="q-opts">${x.o.map(optHtml).join('')}</div><div aria-live="polite">${d?`<div class="dit ${x.o[qz.c]===x.r?'gagne':''}">${prof(x.o[qz.c]===x.r?'bravo':'hmm')}<p><b>${x.o[qz.c]===x.r?['Exact.','Bien vu.','Objection rejetée, c\'est juste.'][qz.i%3]:(qz.c===-1?'Temps écoulé.':'Pas cette fois.')}</b> ${x.e}</p></div>`:''}</div><div class="q-acts">${actHtml}</div></div>`}

let casI=0;const casL=()=>{const d=D[m];return d.cas_pratiques?.length?d.cas_pratiques:d.cas?[d.cas]:[]},casC=()=>casL()[casI]||casL()[0];
function drawCas(){const L=casL(),c=casC(),supp=typeof AJ!=='undefined'?AJ.filter(a=>a.type==='cas'&&a.matiere&&plat(a.matiere)===plat(D[m].titre)):[];$('corps').innerHTML=`<div style="max-width:820px">${L.length>1?`<div class="row" style="flex-wrap:wrap;margin-bottom:18px">${L.map((x,i)=>`<button${i===casI?' class="btn f"':''} data-cas="${i}" aria-pressed="${i===casI}" title="${x.titre}">Cas ${i+1}</button>`).join('')}</div>`:''}<h2 style="margin-bottom:18px">${c.titre}</h2><div class="en"><p>${c.enonce}</p><p><b>${c.question}</b></p></div><p style="margin:18px 0">Rédige d'abord ta réponse sur une feuille, puis découvre le corrigé étape par étape.</p>${c.etapes.slice(0,vus-1).map(e=>`<div class="st"><h3>${e[0]}</h3><p>${e[1]}</p></div>`).join('')}<div class="row">${vus<=c.etapes.length?`<button class="btn f" data-a="etape">${vus===1?'Voir la première étape':'Étape suivante : '+c.etapes[vus-1][0].toLowerCase()}</button><button data-a="toutes">Tout afficher</button>`:'<button data-a="cacher">Masquer le corrigé</button>'}</div>${supp.length?`<section class="st" style="margin-top:38px"><h2>Autres cas pratiques</h2><ul class="ls">${supp.map(a=>`<li><a href="#doc-${E(a.id)}"><b>${E(a.titre)}</b><span>${E(a.desc||'Cas pratique corrigé')}</span></a></li>`).join('')}</ul></section>`:''}</div>`}

function draw(){const d=D[m];$('matiere').classList.toggle('is-focus',tab!=='fiches');setTimeout(ecoute);$('mt').textContent=d.titre;$('mc').textContent=d.chapeau;const lv=MAT[m]?.[1]||(m==='intro'?'l1':'l2');$('mfil').innerHTML=`<a href="#cours">Cours</a><span><a href="#${lv}">${LV[lv][0]}</a></span>`;
$('tabs').innerHTML=TABS.map(t=>`<button role="tab" aria-selected="${t[0]===tab}" data-t="${t[0]}">${ic(TB[t[0]])}<span>${t[1]}</span></button>`).join('');requestAnimationFrame(()=>window.adelUpdateTabsOverflow?.());
if(!plein(m,tab)){$('corps').innerHTML='<p>En préparation.</p>';return}
if(tab==='fiches'){
  $('corps').innerHTML=d.fiches.map(fiche).join('');
  if(m==='contrats')lier($('corps'));
  const rf=resOf(m).fiche;
  if(rf!=null){const els=[...$('corps').children];if(els[rf]&&els[rf].open!=null)els.forEach((el,idx)=>{if(el.open!=null)el.open=idx===rf})}
}
if(tab==='cartes'){
  const r=resOf(m).fc;
  if(r&&Array.isArray(r.l)&&r.l.length&&r.i>0&&r.i<r.l.length&&r.l.every(idx=>D[m].cartes[idx])){pqt=r.pqt||'';fc={l:r.l,i:r.i,b:false}}
  else newFc();
  drawFc();
}
if(tab==='quiz'){
  const r=resOf(m).quiz;
  if(r&&r.qz&&Array.isArray(r.qz.l)&&r.qz.l.length&&r.qz.i<r.qz.l.length){nivQ=r.nivQ;qz=r.qz}
  else{nivQ=null;newQz()}
  drawQz();
}
if(tab==='cas'){
  const r=resOf(m).cas,L=casL();
  if(r){casI=Math.min(Math.max(0,r.casI||0),Math.max(0,L.length-1));const maxV=(L[casI]?.etapes?.length||0)+1;vus=Math.min(Math.max(1,r.vus||1),maxV)}
  else{vus=1;casI=0}
  drawCas();
}
if(tab==='carte'){$('corps').innerHTML='';requestAnimationFrame(()=>{if(tab==='carte'&&!$('matiere').hidden)carteM(d.carte)})}}
$('tabs').onclick=e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t){location.hash=m+'-'+t;scrollTo({top:0})}};
$('corps').addEventListener('toggle',e=>{if(tab!=='fiches')return;const d=e.target;if(!d.matches?.('details.fiche')||!d.open)return;const idx=[...$('corps').children].indexOf(d);if(idx>=0){resOf(m).fiche=idx;saveRes()}},true);
$('corps').onclick=e=>{const o=e.target.closest('[data-o]'),b=e.target.closest('[data-a]'),nq=e.target.closest('[data-niv]'),pq=e.target.closest('[data-pq]');if(nq){nivQ=+nq.dataset.niv;newQz();saveQzRes();drawQz();return}if(pq){pqt=pq.dataset.pq;newFc();drawFc();return}
if(o&&qz&&qz.c==null){const idx=+o.dataset.o;qz.sel=idx;o.closest('.q-opts')?.querySelectorAll('.o').forEach((el,k)=>{const on=k===idx;el.classList.toggle('sel',on);el.setAttribute('aria-pressed',on)});const val=$('qval');if(val){val.disabled=false;val.focus({preventScroll:true})}return}
const kc=e.target.closest('[data-cas]');if(kc){casI=+kc.dataset.cas;vus=1;saveCasRes();drawCas();return}
if(!b)return;const a=b.dataset.a,set=v=>{S.su[m+fc.l[fc.i]]=v;fc.i++;fc.b=false;saveFcRes()};
({flip(){fc.b=!fc.b;drawFc();$('fcard').focus({preventScroll:true})},oui(){window.adelFeedback?.(true);set(1);drawFc()},non(){window.adelFeedback?.(false);set(0);drawFc()},next(){fc.i++;fc.b=false;saveFcRes();drawFc()},prev(){if(fc.i){fc.i--;fc.b=false;saveFcRes();drawFc()}},mix(){fc={l:mix(fc.l),i:0,b:false};saveFcRes();drawFc()},rev(){newFc(true);saveFcRes();drawFc()},tout(){newFc();saveFcRes();drawFc()},qval(){if(!qz||qz.c!=null||qz.sel==null)return;qz.c=qz.sel;const x=qz.l[qz.i];const _ok=x.o[qz.c]===x.r;window.adelFeedback?.(_ok);if(_ok){qz.s++;S.q[clq(x)]=1}else{S.q[clq(x)]=0;qz.ko.push(x)}saveQzRes();drawQz();$('qn')?.focus({preventScroll:true});$('qn')?.scrollIntoView({block:'nearest',behavior:'smooth'})},qn(){qz.i++;qz.c=null;qz.sel=null;saveQzRes();drawQz();const h=$('corps').getBoundingClientRect().top-130;if(h<0||qz.i>=qz.l.length)scrollTo({top:scrollY+h})},again(){document.querySelector('.cfb')?.remove();newQz();saveQzRes();drawQz()},niv(){nivQ=null;newQz();delete resOf(m).quiz;saveRes();drawQz()},etape(){vus++;saveCasRes();drawCas()},toutes(){vus=casC().etapes.length+1;saveCasRes();drawCas()},cacher(){vus=1;saveCasRes();drawCas()}})[a]()};

$('meth').innerHTML=D.methode.map((x,i)=>`<details class="fiche" id="mm${i+1}" ${i?'':'open'}><summary><span class="n">${i+1}</span><span>${x.t}</span><span aria-hidden="true">+</span></summary><div class="in"><p class="idee">${x.but}</p><div>${x.pas.map(p=>`<div class="st"><h3><mark>${p[0]}</mark></h3><p>${p[1]}</p></div>`).join('')}</div>${x.erreur?`<p class="pg"><b>L'erreur à éviter</b>${x.erreur}</p>`:''}</div></details>`).join('');

function route(first){const raw=location.hash.slice(1)||'accueil';const a=raw.split('-')[0];let b='',c='';if(a==='article'||a==='lire'){const rest=raw.slice(a.length+1);const keys=Object.keys(CT).sort((x,y)=>y.length-x.length);const key=keys.find(k=>rest===k||rest.startsWith(k+'-'));if(key){b=key;c=rest===key?'':rest.slice(key.length+1)}else{const cut=rest.indexOf('-');b=cut<0?rest:rest.slice(0,cut);c=cut<0?'':rest.slice(cut+1)}}else if(a==='bibliotheque'){const rest=raw.slice('bibliotheque-'.length);const keys=D.biblio.map(x=>x.k).sort((x,y)=>y.length-x.length);const key=keys.find(k=>rest===k||rest.startsWith(k+'-'));if(key){b=key;c=rest===key?'':rest.slice(key.length+1)}else{const cut=rest.indexOf('-');b=cut<0?rest:rest.slice(0,cut);c=cut<0?'':rest.slice(cut+1)}}else if(a==='doc'){b=raw.slice(4)}else{const parts=raw.split('-');b=parts[1]||'';c=parts[2]||''}let v=a;
if(a==='m_contrats')a='contrats';if(a==='intro'||a==='contrats'||MAT[a]){v='matiere';m=a;tab=TABS.some(t=>t[0]===b)?b:'fiches';draw();if(tab==='fiches'&&c)document.querySelectorAll('#corps>*').forEach((x,i)=>{if(x.open!=null)x.open=i===c-1})}
else if(LV[a]){v='niveau';niveau(a)}
else if(!['accueil','cours','ressources','bibliotheque','article','lire','doc','gestion','methode','apropos','communaute'].includes(a))v='accueil';
if(v==='accueil'){pans('pans1');accueil()}if(v==='cours')pans('pans2');if(v==='ressources')chercher();if(v==='bibliotheque')rayons(b,c);if(v==='article')article(b,c);if(v==='lire'){v='article';$('btx').textContent=CT[b]?.t||'';lire(b,c)}if(v==='doc')docu(b);if(v==='communaute')window.adelDrawCom?.();if(v==='gestion')gestion();if(v!=='matiere')finC?.();
document.body.dataset.m=v==='niveau'&&LV[a][4]?'cours':v==='niveau'&&(L3[a]||a==='l3')?'niv':v==='matiere'&&MAT[a]?(MAT[a][1]==='l1'?'intro':'contrats'):v==='matiere'||v==='niveau'?a:v;
document.querySelectorAll('.v').forEach(x=>x.hidden=x.id!==v);sceneDe(v);document.querySelectorAll('.v[hidden] audio').forEach(x=>x.pause());
const g=['matiere','niveau','methode'].includes(v)?'cours':v==='article'||v==='doc'?'bibliotheque':v;
document.querySelectorAll('header nav a').forEach(x=>x.getAttribute('href')==='#'+g?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
window.adelApplBlocs?.();window.adelApplMasques?.();
const cible=v==='methode'&&b?$('mm'+b):v==='matiere'&&c?document.querySelectorAll('#corps>*')[c-1]:null;
const _tMap={accueil:'ADeL, Académie de droit en ligne',cours:'Cours | ADeL',ressources:'Chercher | ADeL',bibliotheque:'Bibliothèque | ADeL',methode:'Méthodologie | ADeL',apropos:'À propos | ADeL',communaute:'Communauté | ADeL',gestion:'Gestion | ADeL'};
if(v==='matiere'&&MAT[a])document.title=MAT[a][0]+' | ADeL';
else if(v==='niveau'&&LV[a])document.title=LV[a][0]+' | ADeL';
else if(v==='article'&&CT[b])document.title=CT[b].t+(c?' · art. '+c:'')+' | ADeL';
else document.title=_tMap[v]||'ADeL, Académie de droit en ligne';
if(cible){if(cible.open!=null)cible.open=true;cible.scrollIntoView()}else if(first!==true)scrollTo(0,0)}
const CL='adel-site';let db=null,MO={},MOI={},proprio=false,etat='Connexion…';
const corpsAj=async id=>{if(frais[id])return frais[id];const a=(window.ADEL_AJ_ALL||AJ).find(z=>z.id===id);if(!a)throw 0;if(a.texteDisponible===false)return frais[id]='';if(proprio){const r=await gh(`/contents/ajouts/${encodeURIComponent(id)}.txt`,{brut:1});if(r.ok)return frais[id]=await r.text()}const x=await fetch(`ajouts/${encodeURIComponent(id)}.txt?v=${a.maj||0}`);if(!x.ok)throw 0;return frais[id]=await x.text()};
const lisQ=t=>{const L=[];let c=null;for(let l of t.split('\n')){l=l.trim();const m=l.match(/^(Q|R|N)\s*:\s*(.+)$/i);if(m&&/q/i.test(m[1])){c={q:m[2],b:'',f:[],e:'',r:'',n:1};L.push(c)}else if(!c||!l)continue;else if(m&&/n/i.test(m[1]))c.n=Math.min(3,Math.max(1,parseInt(m[2])||1));else if(m)c.r=m[2];else if(/^\+/.test(l))c.b=l.slice(1).trim();else if(/^[-–]/.test(l))c.f.push(l.slice(1).trim());else if(/^=/.test(l))c.e=l.slice(1).trim();else if(c.r)c.r+=' '+l}return L};
const NQ={},NF={};let genF=0;
/* fiches ajoutées dans Gestion : placées après celles du fichier de la matière */
const chargeFiches=()=>{const gen=++genF,n=v=>plat(v||'').trim();
  for(const k in D)if(NF[k]!=null)D[k].fiches.length=NF[k];
  const l=AJ.filter(a=>a.type==='fiche'&&a.matiere&&a.texteDisponible!==false).sort((a,b)=>String(a.id).localeCompare(String(b.id)));
  if(!l.length)return;
  Promise.all(l.map(a=>corpsAj(a.id).catch(()=>''))).then(T=>{if(gen!==genF)return;
    l.forEach((a,i)=>{const mt=n(a.matiere),k=Object.keys(MAT).find(x=>D[x]&&[D[x].titre,MAT[x][0],MAT[x][2]].some(v=>n(v)===mt));
      if(!k||!T[i].trim())return;
      D[k].fiches||=[];NF[k]??=D[k].fiches.length;
      D[k].fiches.push({t:E(a.titre),f:{idee:E(a.desc),html:riche(T[i]),blocs:[],piege:'',refs:E(a.source)}})});
    if(location.hash.startsWith('#gestion'))return;
    /* page d'une matière déjà ouverte : la redessiner pour montrer les fiches ajoutées */
    const h=location.hash.slice(1).split('-')[0],cur=h==='m_contrats'?'contrats':h;
    if(D[cur]&&NF[cur]!=null)route(true);else rafr()})};
const charge=()=>{chargeFiches();const allKeys=new Set(['intro','contrats',...Object.keys(MAT).filter(k=>D[k])]);for(const k of allKeys){if(!D[k])continue;D[k].quiz||=[];D[k].cartes||=[];NQ[k]??=[D[k].quiz.length,D[k].cartes.length];D[k].quiz.length=NQ[k][0];D[k].cartes.length=NQ[k][1]}const an=AJ.filter(a=>a.type==='annot').sort((a,b)=>a.maj-b.maj);if(!an.length)TA=D.expliques;else Promise.all(an.map(a=>corpsAj(a.id).catch(()=>''))).then(l=>{if(AJ.filter(a=>a.type==='annot').length!==an.length)return;const M=new Map(D.expliques.map(z=>[z.c+' '+z.n,z]));l.flatMap(lisA).filter(z=>!z.err).forEach(z=>M.set(z.c+' '+z.n,z));TA=[...M.values()];if(!location.hash.startsWith('#gestion'))rafr()});AJ.filter(a=>a.type==='quiz'||a.type==='cartes').forEach(async a=>{const mt=(a.matiere||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let k=Object.keys(MAT).find(key=>D[key]&&((D[key].titre||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')===mt||(MAT[key][0]||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')===mt||(MAT[key][2]||'').toLowerCase()===mt));if(!k)k=a.niveau==='Licence 2'?'contrats':'intro';if(!D[k])return;D[k].quiz||=[];D[k].cartes||=[];const maj=a.maj;try{const L=lisQ(await corpsAj(a.id));if(!AJ.some(z=>z.id===a.id&&z.maj===maj)||D[k].quiz._v===a.id+maj)return;L.forEach(x=>{if(a.type==='quiz'){if(x.b&&x.f.length&&!D[k].quiz.some(z=>z[0]===E(x.q)))D[k].quiz.push([E(x.q),[x.b,...x.f].map(E),E(x.e),x.n])}else if(x.r&&!D[k].cartes.some(z=>z[1]===E(x.q)))D[k].cartes.push([E(a.titre),E(x.q),E(x.r),''])})}catch(err){console.warn('ADeL',err)}})};
const riche=t=>{const o=[];let u=0;for(const l of t.split('\n')){const x=E(l.trim()).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');const li=/^[-•] /.test(l.trim());if(u&&!li){o.push('</ul>');u=0}if(!x)continue;if(li){if(!u){o.push('<ul>');u=1}o.push('<li>'+x.replace(/^[-•] /,'')+'</li>')}else if(/^###\s/.test(x))o.push('<h4>'+x.slice(4)+'</h4>');else if(/^##\s/.test(x))o.push('<h3>'+x.slice(3)+'</h3>');else if(/^#\s/.test(x))o.push('<h2>'+x.slice(2)+'</h2>');else o.push('<p>'+x+'</p>')}if(u)o.push('</ul>');return o.join('')};
function parseCas(t){const S={enonce:[],question:[],corrige:[],intro:[]};let cur='intro';for(const line of String(t||'').replace(/\r/g,'').split('\n')){const h=line.trim().replace(/^#{1,2}\s*/,'').replace(/:$/,'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(/^(enonce|faits|situation)$/.test(h)){cur='enonce';continue}if(/^(question|question juridique|probleme de droit)$/.test(h)){cur='question';continue}if(/^(corrige|correction|solution)$/.test(h)){cur='corrige';continue}S[cur].push(line)}const clean=k=>S[k].join('\n').trim();const c={enonce:clean('enonce'),question:clean('question'),corrige:clean('corrige')};c.valid=!!(c.enonce&&c.question&&c.corrige);return c}
function renduCas(t){const c=parseCas(t);if(!c.valid)return `<div class="st"><p>Le cas pratique n'utilise pas encore le plan structuré. Voici son contenu :</p>${riche(t)}</div>`;return `<section class="st"><h2>Énoncé</h2>${riche(c.enonce)}</section><section class="st"><h2>Question juridique</h2>${riche(c.question)}</section><details class="fiche" style="margin-top:24px"><summary><span>Afficher le corrigé détaillé</span><span aria-hidden="true">+</span></summary><div class="in">${riche(c.corrige)}</div></details>`}

function docu(id){const allA=window.ADEL_AJ_ALL||AJ,aVis=AJ.find(z=>z.id===id),aRaw=allA.find(z=>z.id===id),a=(typeof proprio!=='undefined'&&proprio)?aRaw:aVis,hidden=!aVis&&aRaw?.type==='code'&&!(typeof proprio!=='undefined'&&proprio);if(hidden){$('dt').textContent='Texte en cours de vérification';$('dd').textContent='Ce texte est temporairement masqué en attendant sa vérification finale.';$('dcorps').innerHTML='<p><a class="btn f" href="#bibliotheque">Retour à la bibliothèque</a></p>';return}$('dt').textContent=a?a.titre:'Document introuvable';const masqTag=(typeof proprio!=='undefined'&&proprio&&a&&a.type==='code'&&!estAjVisible(a))?' · Masqué pour le public':'';$('dd').textContent=a?[a.source,a.date,a.desc,a.domaine,a.niveau].filter(Boolean).join(' · ')+masqTag:"Il a peut-être été retiré, ou la page finit de se charger.";const retour=a?.type==='decision'?'<a href="#bibliotheque-jurisprudence">La jurisprudence</a>':'<a href="#bibliotheque-ressources">Bibliothèque des ressources</a>';const src=a?.pdf||a?.fichierOriginal||'';const original=src?`<a href="${E(src)}" download="${E(a.originalNom||src.split('/').pop())}" rel="noopener">Télécharger le fichier original</a>`:'';const pdfTexte=a&&a.type!=='audio'&&a.texteDisponible!==false?` <button type="button" class="btn" data-export-doc="${E(id)}">PDF (édition ADeL)</button>`:'';const adminBtns=(typeof proprio!=='undefined'&&proprio&&a)?`<span class="doc-adm" style="display:inline-flex;gap:8px;flex-wrap:wrap;margin-left:8px">${a.type==='code'?`<button type="button" class="btn" data-doc-vis="${E(id)}">${estAjVisible(a)?'Masquer':'Rendre visible'}</button>`:''}${a.type!=='audio'?`<button type="button" class="btn" data-doc-edit="${E(id)}">Modifier le texte</button>`:''}</span>`:'';$('dfil').innerHTML=[retour,original,pdfTexte].filter(Boolean).join(' · ')+adminBtns;const bv=$('dfil').querySelector('[data-doc-vis]');if(bv)bv.onclick=async()=>{const visSet=new Set(window.ADEL_AJ_VIS||[]),masqSet=new Set(window.ADEL_AJ_MASQ||[]),show=!estAjVisible(a);if(show){visSet.add(id);masqSet.delete(id)}else{visSet.delete(id);masqSet.add(id)}try{await enreg(j=>{j.ajoutsVisibles=[...visSet];j.ajoutsMasques=[...masqSet]},(show?'Afficher ':'Masquer ')+id);bulle(show?'Texte rendu visible sur le site.':'Texte masqué du public.');docu(id)}catch(err){bulle('Erreur lors de la mise à jour.')}};const be=$('dfil').querySelector('[data-doc-edit]');if(be)be.onclick=()=>{if(typeof ouvreEditeurAjout==='function')ouvreEditeurAjout(a)};$('dcorps').innerHTML='';if(a?.type==='audio'){$('dcorps').innerHTML=lecteur(a);return}if(!a)return;if(src&&/\.pdf(?:$|[?#])/i.test(src)){$('dcorps').innerHTML=`<section class="st"><p><b>Document original</b> : ${E(a.originalNom||a.titre)}</p><iframe title="${E(a.titre)}" src="${E(src)}#toolbar=1&navpanes=0&view=FitH" style="width:100%;height:min(82vh,1000px);min-height:520px;border:1px solid var(--line);border-radius:12px;background:#fff" loading="lazy"></iframe></section>`;return}if(a.texteDisponible===false){$('dcorps').innerHTML='<p>Le fichier original est disponible au téléchargement. Son format ne permet pas encore une lecture intégrée dans le navigateur.</p>';return}corpsAj(id).then(t=>{if(location.hash==='#doc-'+id){$('dcorps').innerHTML=a.type==='cas'?renduCas(t):riche(t)}}).catch(()=>$('dcorps').textContent="Le document ne s'est pas chargé.")}
const HORS='script,style,textarea,input,select,svg,.tx,.edi,.outil,#gestion,#dcorps,[data-adel-instance]',norm=x=>x.replace(/\s+/g,' ').trim();
const _fmtInl=s=>E(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/__(.+?)__/g,'<u>$1</u>').replace(/==(.+?)==/g,'<mark class="adel-hl">$1</mark>').replace(/(^|[^*])\*(?!\s)([^\n*]+?)(?<!\s)\*/g,'$1<em>$2</em>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
const _hasFmt=s=>/\*\*|__|==|(^|[^*])\*[^\s*]|\[[^\]]+\]\(https?:/.test(s||'');
const appl=r=>{if(!r||r.nodeType===1&&r.closest?.(HORS))return;const w=document.createTreeWalker(r.nodeType===3?r.parentNode||r:r,4);const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(n=>{if(n.parentElement?.closest(HORS))return;if(n.parentElement?.dataset?.adelFmt)return;const o=n._o??norm(n.data);if(!o)return;const g=MO[o],av=n._a??n.data.match(/^\s*/)[0],ap=n._p??n.data.match(/\s*$/)[0];if(g!=null&&norm(n.data)!==norm(g)&&(n._o||norm(n.data)===o)){if(_hasFmt(g)){const sp=document.createElement('span');sp.dataset.adelFmt='1';sp.dataset.adelOrig=o;sp.innerHTML=av+_fmtInl(g)+ap;n.replaceWith(sp)}else{n._o=o;n._a=av;n._p=ap;n.data=av+g+ap}}else if(g==null&&n._o){n.data=av+n._o+ap;delete n._o}})};
new MutationObserver(l=>{if(Object.keys(MO).length)l.forEach(m=>m.addedNodes.forEach(appl))}).observe(document.body,{childList:true,subtree:true});
const appliqueTextesIndependants=()=>{document.querySelectorAll('[data-adel-instance]').forEach(el=>{if(!Object.prototype.hasOwnProperty.call(el,'_adelDefaultHTML'))el._adelDefaultHTML=el.innerHTML;const v=MOI[el.dataset.adelInstance];if(typeof v==='string'){if(el.dataset.adelMultiline==='paragraphs')el.innerHTML=window.adelFormatTexte?window.adelFormatTexte(v):v.split(/\n\s*\n/).map(x=>`<p>${E(x.trim())}</p>`).join('');else el.innerHTML=_fmtInl(v)}else el.innerHTML=el._adelDefaultHTML})};
window.ADEL_AJ_ALL=window.ADEL_AJ_ALL||[];window.ADEL_AJ_VIS=window.ADEL_AJ_VIS||[];window.ADEL_AJ_MASQ=window.ADEL_AJ_MASQ||[];
const estOhada=a=>/ohada|acte uniforme|audcg|auscgie|aupsrve|aupcap|auctmr|auve|ccja|traite/i.test([a?.id,a?.titre,a?.source,a?.domaine,a?.desc].filter(Boolean).join(' '));
const estAjVisible=a=>{if(!a||a.type!=='code')return true;if((window.ADEL_AJ_MASQ||[]).includes(a.id))return false;if((window.ADEL_AJ_VIS||[]).includes(a.id))return true;return estOhada(a)};
const recoit=(aj,mo,moi)=>{if(aj){const v={};window.ADEL_AJ_ALL.forEach(a=>v[a.id]=a);const all=aj.filter(a=>a&&a.id&&a.titre).map(a=>v[a.id]?.maj===a.maj?v[a.id]:a).sort((a,b)=>(b.maj||0)-(a.maj||0));window.ADEL_AJ_ALL=all;AJ=proprio?all:all.filter(estAjVisible);majCT();charge();for(const k in TX)if(k.startsWith('aj'))delete TX[k];RS0();AJ.filter(a=>!['quiz','cartes','annot'].includes(a.type)).forEach(a=>RS.push({ty:TYA[a.type]?.[0]||'Fiche de cours',t:a.titre,h:a.type==='code'?'article-'+(a.remplace||'aj'+a.id):'doc-'+a.id,nv:a.type==='code'||a.type==='decision'?'Bibliothèque':a.niveau||'Méthodologie',c:a.niveau==='Licence 1'?'n1':a.niveau==='Licence 2'?'n2':a.type==='methode'?'n3':'',m:a.matiere||(a.type==='code'?rayon(a.rayon||'textes')?.t:a.type==='decision'?a.source||'Jurisprudence':'Autres ressources')||'',g:a.type==='decision'?a.matiere||'Autres décisions':'',x:plat([a.titre,a.desc,a.matiere,a.domaine,a.niveau,a.source,(a.texte||'').slice(0,20000)].join(' '))}))}
if(mo)MO=mo;if(moi)MOI=moi;appliqueTextesIndependants();appl(document.body);if(location.hash.match(/^#(intro|contrats|matiere)/)||MAT[location.hash.slice(1).split('-')[0]])ecoute();try{localStorage.setItem(CL,JSON.stringify({m:MO}))}catch(err){console.warn('ADeL',err)}};
const rafr=()=>{const v=(location.hash.slice(1)||'accueil').split('-')[0];if(['niveau','l1','l2',...nivs(),'accueil','cours','ressources','bibliotheque','doc','gestion'].includes(v)&&!(v==='gestion'&&$('gt')?.value)||/^#niv/.test(location.hash)||/^#(article|lire)-/.test(location.hash)&&(proprio||Object.keys(AR).length||AJ.some(a=>a.type==='code')))route(true)};
try{MO=JSON.parse(localStorage.getItem(CL)||'{}').m||{}}catch(err){console.warn('ADeL',err)}
fetch('ajouts.json?v='+Date.now(),{cache:'no-store'}).then(x=>x.ok?x.json():null).then(j=>{if(j&&!db){AR=j.articles||{};fusR(j.rayons);fusN(j.niveaux);window.ADEL_MASQUES=j.masques||[];window.ADEL_CM=j.cartesMentales||{};window.ADEL_BLOCS=j.blocsPerso||[];window.ADEL_AJ_VIS=Array.isArray(j.ajoutsVisibles)?j.ajoutsVisibles:[];window.ADEL_AJ_MASQ=Array.isArray(j.ajoutsMasques)?j.ajoutsMasques:[];window.ADEL_COM=j.communaute||window.ADEL_COM_DEF;window.adelSyncComNav?.();recoit(j.ajouts||[],j.textes||{},j.textesIndependants||{});window.adelApplBlocs?.();window.adelApplMasques?.();window.adelApplCM?.();rafr()}}).catch(()=>{});
const AC='adel-acces';let acces=null;try{localStorage.removeItem(AC);acces=JSON.parse(sessionStorage.getItem(AC)||'null')}catch(err){console.warn('ADeL',err)}
const b64=t=>{const u=new TextEncoder().encode(t);let z='';for(let i=0;i<u.length;i+=30000)z+=String.fromCharCode(...u.subarray(i,i+30000));return btoa(z)};
const gh=async(ch,o={})=>{const x=await fetch(`https://api.github.com/repos/${acces.d}${ch}`,{cache:'no-store',...o,headers:{Authorization:'Bearer '+acces.k,Accept:o.brut?'application/vnd.github.raw+json':'application/vnd.github+json'}});if(!x.ok){const e=new Error('GitHub '+x.status);e.s=x.status;throw e}return x};
const shaDe=async p=>{const i=p.lastIndexOf('/');const l=await(await gh('/contents/'+(i<0?'':p.slice(0,i)))).json();return l.find(z=>z.path===p)?.sha};
const ecrit=async(p,t,msg)=>{for(let n=0;;n++){try{await gh('/contents/'+p,{method:'PUT',body:JSON.stringify({message:msg,content:b64(t),sha:await shaDe(p)})});return}catch(e){if(n<2&&(e.s===409||e.s===422)){await new Promise(k=>setTimeout(k,900));continue}throw e}}};
const ecritB=async(p,c,msg)=>{await gh('/contents/'+p,{method:'PUT',body:JSON.stringify({message:msg,content:c,sha:await shaDe(p).catch(()=>undefined)})})},lit64=f=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=ko;r.readAsDataURL(f)}),efface=async p=>{const sha=await shaDe(p);if(sha)await gh('/contents/'+p,{method:'DELETE',body:JSON.stringify({message:'Retrait : '+p,sha})})};
const lit=async()=>{try{return JSON.parse(await(await gh('/contents/ajouts.json',{brut:1})).text())}catch(e){if(e.s===404)return{textes:{},ajouts:[]};throw e}};
const enreg=async(f,msg)=>{const j=await lit();j.ajouts||=[];j.textes||={};f(j);await ecrit('ajouts.json',JSON.stringify(j,null,1),msg);AR=j.articles||{};fusR(j.rayons);fusN(j.niveaux);window.ADEL_MASQUES=j.masques||[];window.ADEL_CM=j.cartesMentales||{};window.ADEL_BLOCS=j.blocsPerso||[];window.ADEL_AJ_VIS=Array.isArray(j.ajoutsVisibles)?j.ajoutsVisibles:[];window.ADEL_AJ_MASQ=Array.isArray(j.ajoutsMasques)?j.ajoutsMasques:[];window.ADEL_COM=j.communaute||window.ADEL_COM_DEF;window.adelSyncComNav?.();recoit(j.ajouts.map(a=>({...a,texte:frais[a.id]||''})),j.textes,j.textesIndependants);window.adelApplBlocs?.();window.adelApplMasques?.();window.adelApplCM?.()};
const frais={};
const outils=()=>{if(!$('out'))document.body.insertAdjacentHTML('beforeend','<div class="outil" id="out"><a href="#gestion">Gérer le site</a><button id="bed">Modifier les textes</button><button id="bblk" hidden>+ Ajouter un bloc</button></div>');$('bed').onclick=()=>{const on=document.body.classList.toggle('edite');$('bed').textContent=on?'Terminer':'Modifier les textes';$('bblk').hidden=!on;$('bblk').onclick=()=>ouvreBloc();$('out').firstChild.textContent=on?'Touche un texte pour le changer':'Gérer le site'}};
const entre=async()=>{const p=await(await gh('')).json();if(!p.permissions?.push){const e=new Error('droits');e.s=403;throw e}const j=await lit();db=1;proprio=true;etat='ok';$('gestion')?.classList.add('is-admin');AR=j.articles||{};fusR(j.rayons);fusN(j.niveaux);window.ADEL_MASQUES=j.masques||[];window.ADEL_CM=j.cartesMentales||{};window.ADEL_BLOCS=j.blocsPerso||[];window.ADEL_AJ_VIS=Array.isArray(j.ajoutsVisibles)?j.ajoutsVisibles:[];window.ADEL_AJ_MASQ=Array.isArray(j.ajoutsMasques)?j.ajoutsMasques:[];window.ADEL_COM=j.communaute||window.ADEL_COM_DEF;window.adelSyncComNav?.();recoit(j.ajouts||[],j.textes||{},j.textesIndependants||{});window.adelApplBlocs?.();window.adelApplMasques?.();window.adelApplCM?.();outils();rafr()};
if(acces)entre().catch(e=>{etat=e.s===401?'cle':'erreur';rafr()});else etat='absent';
const ouvreA=async(c,n)=>{const T=await brut(c),o=T.find(a=>a[0]===n),m=AR[c]?.[n];if(!o)return;const el=document.createElement('div');el.className='edi';el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Modifier cet article"><h2 style="font-size:24px">${E(CT[c].t)}${n==='texte'?'':', article '+nomA(n)}</h2><label for="eat">Titre de l'article (facultatif)</label><input type="text" id="eat" value="${E(m?.t??o[3])}"><label for="eax">Texte</label><textarea id="eax" style="min-height:240px"></textarea><label for="ean">Note sous l'article (facultatif)</label><input type="text" id="ean" value="${E(m?.n??o[2])}" placeholder="Exemple : modifié par la loi du…"><p class="aide" id="eam" aria-live="polite">Le PDF à télécharger et l'article expliqué gardent leur propre texte.</p><div class="row"><button class="btn f" id="eao">Enregistrer</button>${m?'<button id="ear">Remettre le texte d\'origine</button>':''}<button id="eaa">Annuler</button></div></div>`;document.body.append(el);$('eax').value=m?.x??o[1];$('eax').focus();
const fin=async v=>{$('eam').textContent='Enregistrement…';try{await enreg(j=>{j.articles||={};const q=j.articles[c]||={};if(v)q[n]=v;else delete q[n];if(!Object.keys(q).length)delete j.articles[c]},`${CT[c].c}, article ${n}`);el.remove();route(true)}catch(e){$('eam').textContent="L'enregistrement n'a pas fonctionné. Vérifie ta connexion, puis réessaie."}};
$('eao').onclick=()=>{const x=$('eax').value.trim();if(x)fin({x,t:$('eat').value.trim(),n:$('ean').value.trim()});else $('eam').textContent='Le texte est vide.'};$('eaa').onclick=()=>el.remove();if($('ear'))$('ear').onclick=()=>fin(null);el.onkeydown=e=>{if(e.key==='Escape')el.remove()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ma]');if(b&&!document.body.classList.contains('edite'))ouvreA(...b.dataset.ma.split('|'))});
const ouvreInstance=el=>{const key=el.dataset.adelInstance,initial=MOI[key]??el.innerText.replace(/\n{3,}/g,'\n\n').trim(),dlg=document.createElement('div');dlg.className='edi';dlg.innerHTML='<div role="dialog" aria-modal="true" aria-label="Modifier ce texte"><h2 style="font-size:24px">Modifier ce texte indépendamment</h2><textarea id="edi-instance" style="min-height:170px"></textarea><p style="margin:8px 0 4px;font-weight:700;font-size:13.5px">Aperçu</p><div class="fmt-prev" id="edi-instance-prev"></div><p class="aide" id="edi-instance-msg">Cette modification ne changera pas les autres mentions du fondateur.</p><div class="row"><button class="btn f" id="edi-instance-save">Enregistrer</button><button id="edi-instance-reset">Rétablir d’origine</button><button id="edi-instance-hide" style="color:#a12622;border-color:#d99a98">Masquer ce bloc</button><button id="edi-instance-cancel">Annuler</button></div></div>';document.body.append(dlg);const ta=dlg.querySelector('#edi-instance'),prev=dlg.querySelector('#edi-instance-prev');ta.value=initial;const majP=()=>{prev.innerHTML=window.adelFormatTexte?window.adelFormatTexte(ta.value):E(ta.value)};window.adelBarreFormat?.(ta,majP);ta.oninput=majP;majP();ta.focus();const close=()=>dlg.remove();const save=async value=>{const next={...MOI};if(value==null)delete next[key];else next[key]=value.trim();dlg.querySelector('#edi-instance-msg').textContent='Enregistrement…';try{await enreg(j=>{j.textesIndependants||={};if(value==null)delete j.textesIndependants[key];else j.textesIndependants[key]=value.trim()},'Texte indépendant : '+key);MOI=next;appliqueTextesIndependants();close()}catch(e){dlg.querySelector('#edi-instance-msg').textContent="L’enregistrement n’a pas fonctionné. Réessaie."}};dlg.querySelector('#edi-instance-save').onclick=()=>{if(ta.value.trim())save(ta.value);else dlg.querySelector('#edi-instance-msg').textContent='Le texte ne peut pas être vide.'};dlg.querySelector('#edi-instance-reset').onclick=()=>save(null);dlg.querySelector('#edi-instance-hide').onclick=async()=>{if(!confirm('Masquer ce bloc sur le site ? (Tu pourras le réafficher depuis Gestion > Réglages.)'))return;const mkey=norm(initial).slice(0,220);window.ADEL_MASQUES=window.ADEL_MASQUES||[];if(!window.ADEL_MASQUES.includes(mkey))window.ADEL_MASQUES.push(mkey);el.dataset.adelMasked='1';el.style.display='none';try{await enreg(j=>{j.masques=j.masques||[];if(!j.masques.includes(mkey))j.masques.push(mkey)},'Bloc masqué');bulle('Bloc masqué et enregistré.');close()}catch(e){bulle('Masqué localement. Vérifie ta connexion.');close()}};dlg.querySelector('#edi-instance-cancel').onclick=close;dlg.onkeydown=e=>{if(e.key==='Escape')close()}};
const ouvreE=n=>{const fmtHost=n.nodeType===1&&n.dataset?.adelFmt?n:n.parentElement?.closest?.('[data-adel-fmt]');const o=fmtHost?fmtHost.dataset.adelOrig:(n._o??norm(n.data));const valInit=fmtHost?(MO[o]??norm(fmtHost.textContent)):(MO[o]??norm(n.data));const el=document.createElement('div');el.className='edi';el.innerHTML='<div role="dialog" aria-modal="true" aria-label="Modifier ce texte"><h2 style="font-size:24px">Modifier ce texte</h2><textarea id="edt" style="min-height:130px"></textarea><p style="margin:8px 0 4px;font-weight:700;font-size:13.5px">Aperçu</p><div class="fmt-prev" id="ed-prev"></div><p class="aide" id="edm" aria-live="polite">Le même texte sera changé partout où il apparaît sur le site.</p><div class="row"><button class="btn f" id="edo">Enregistrer</button>'+(n._o||fmtHost?'<button id="edr">Remettre le texte d\'origine</button>':'')+'<button id="edm-hide" style="color:#a12622;border-color:#d99a98">Masquer ce bloc</button><button id="eda">Annuler</button></div></div>';document.body.append(el);const t=$('edt'),prev=$('ed-prev');t.value=valInit;const majP=()=>{prev.innerHTML=typeof _fmtInl==='function'?_fmtInl(t.value):E(t.value)};window.adelBarreFormat?.(t,majP);t.oninput=majP;majP();t.focus();
const fin=async g=>{const m={...MO};if(g==null||norm(g)===o)delete m[o];else m[o]=g.trim();$('edm').textContent='Enregistrement…';try{await enreg(j=>{if(m[o]==null)delete j.textes[o];else j.textes[o]=m[o]},'Texte du site modifié');el.remove();bulle('Texte enregistré.')}catch(e){$('edm').textContent="L'enregistrement n'a pas fonctionné. Vérifie ta connexion, puis réessaie."}};
$('edo').onclick=()=>{if(norm(t.value))fin(t.value)};const _bh=$('edm-hide');if(_bh)_bh.onclick=async()=>{if(!confirm('Masquer ce bloc sur le site ? (Tu pourras le réafficher à tout moment dans Gestion > Réglages.)'))return;$('edm').textContent='Masquage en cours…';const key=norm(o).slice(0,220);window.ADEL_MASQUES=window.ADEL_MASQUES||[];if(!window.ADEL_MASQUES.includes(key))window.ADEL_MASQUES.push(key);const hostEl=(fmtHost||n.parentElement)?.closest?.('p,li,h1,h2,h3,h4,blockquote,article,section,figure')||(fmtHost||n.parentElement);if(hostEl&&!hostEl.closest('#gestion,.outil,.edi')){hostEl.dataset.adelMasked='1';hostEl.style.display='none'}try{await enreg(j=>{j.masques=j.masques||[];if(!j.masques.includes(key))j.masques.push(key)},'Bloc masqué');window.adelApplMasques?.();el.remove();bulle('Bloc masqué et enregistré sur GitHub.')}catch(e){el.remove();bulle('Masqué localement. Vérifie ta connexion pour sauvegarder.')}}; $('eda').onclick=()=>el.remove();if($('edr'))$('edr').onclick=()=>fin(null);el.onkeydown=e=>{if(e.key==='Escape')el.remove()}};
document.addEventListener('click',e=>{if(!document.body.classList.contains('edite')||e.target.closest('.outil,.edi,header')&&!e.target.closest('.ruban'))return;const bl=e.target.closest('[data-adel-custom-block]');if(bl){e.preventDefault();e.stopPropagation();ouvreBloc(bl.dataset.adelCustomBlock);return}const tx=e.target.closest('[data-ar]');if(tx){e.preventDefault();e.stopPropagation();ouvreA(...tx.dataset.ar.split('|'));return}const instance=e.target.closest('[data-adel-instance]');if(instance){e.preventDefault();e.stopPropagation();ouvreInstance(instance);return}e.preventDefault();e.stopPropagation();if(e.target.closest(HORS))return;let n=null;const p=document.caretPositionFromPoint?.(e.clientX,e.clientY),q=p?p.offsetNode:document.caretRangeFromPoint?.(e.clientX,e.clientY)?.startContainer;if(q?.nodeType===3&&norm(q.data)&&e.target.contains(q))n=q;else{const w=document.createTreeWalker(e.target,4);while(w.nextNode())if(norm(w.currentNode.data)){n=w.currentNode;break}}if(n&&!n.parentElement.closest(HORS))ouvreE(n)},true);
window.adelFormatTexte=raw=>{
  const inl=s=>E(s)
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/__(.+?)__/g,'<u>$1</u>')
    .replace(/==(.+?)==/g,'<mark class="adel-hl">$1</mark>')
    .replace(/(^|[^*])\*(?!\s)([^*\n]+?)(?<!\s)\*/g,'$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  const lines=String(raw||'').replace(/\r/g,'').split('\n');
  let out='',mode=null;
  const close=()=>{if(mode){out+=`</${mode}>`;mode=null}};
  for(const line of lines){
    const t=line.trim();
    if(!t){close();continue}
    let mm;
    if((mm=t.match(/^[-•]\s+(.*)$/))){if(mode!=='ul'){close();out+='<ul>';mode='ul'}out+='<li>'+inl(mm[1])+'</li>';continue}
    if((mm=t.match(/^\d+[.)]\s+(.*)$/))){if(mode!=='ol'){close();out+='<ol>';mode='ol'}out+='<li>'+inl(mm[1])+'</li>';continue}
    close();
    if((mm=t.match(/^###\s+(.*)$/)))out+='<h4>'+inl(mm[1])+'</h4>';
    else if((mm=t.match(/^##\s+(.*)$/)))out+='<h3>'+inl(mm[1])+'</h3>';
    else out+='<p style="margin:6px 0">'+inl(t)+'</p>';
  }
  close();
  return out;
};
window.adelBarreFormat=(ta,onInput)=>{
  const bar=document.createElement('div');
  bar.className='fmt-bar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Mise en forme');
  bar.innerHTML='<button type="button" data-fmt="b" title="Gras"><b>B</b></button><button type="button" data-fmt="i" title="Italique"><i>I</i></button><button type="button" data-fmt="u" title="Souligné"><u>S</u></button><button type="button" data-fmt="hl" title="Surligner">Surligner</button><button type="button" data-fmt="ul" title="Liste à puces">• Liste</button><button type="button" data-fmt="ol" title="Liste numérotée">1. Num</button><button type="button" data-fmt="h" title="Sous-titre">H</button><button type="button" data-fmt="link" title="Lien">Lien</button>';
  const wrap=(pre,suf,ph)=>{
    const s=ta.selectionStart,e=ta.selectionEnd,v=ta.value,sel=v.slice(s,e)||ph;
    ta.value=v.slice(0,s)+pre+sel+suf+v.slice(e);
    ta.focus();ta.setSelectionRange(s+pre.length,s+pre.length+sel.length);
  };
  const prefixLines=fn=>{
    const s=ta.selectionStart,e=ta.selectionEnd,v=ta.value;
    const ls=v.lastIndexOf('\n',s-1)+1;
    const le=v.indexOf('\n',e);const end=le<0?v.length:le;
    const chunk=v.slice(ls,end).split('\n').map((l,i)=>fn(l,i)).join('\n');
    ta.value=v.slice(0,ls)+chunk+v.slice(end);
    ta.focus();ta.setSelectionRange(ls,ls+chunk.length);
  };
  bar.onclick=ev=>{
    const bt=ev.target.closest('[data-fmt]');if(!bt)return;
    const f=bt.dataset.fmt;
    if(f==='b')wrap('**','**','texte en gras');
    else if(f==='i')wrap('*','*','texte en italique');
    else if(f==='u')wrap('__','__','texte souligné');
    else if(f==='hl')wrap('==','==','texte surligné');
    else if(f==='ul')prefixLines(l=>l.replace(/^[-•]\s+/,'').replace(/^/,'- '));
    else if(f==='ol')prefixLines((l,i)=>l.replace(/^\d+[.)]\s+/,'').replace(/^/,(i+1)+'. '));
    else if(f==='h')prefixLines(l=>'## '+l.replace(/^#{1,3}\s+/,''));
    else if(f==='link'){const u=prompt('Adresse du lien (https://…) :','https://');if(u&&/^https?:\/\//i.test(u.trim()))wrap('[',']('+u.trim()+')','texte du lien')}
    onInput?.();
  };
  ta.parentNode.insertBefore(bar,ta);
  return bar;
};
const ouvreBloc=cle=>{const b=(window.ADEL_BLOCS||[]).find(z=>z.key===cle),page=location.hash||'#accueil';if(!b&&page.startsWith('#gestion')){bulle('Ouvre d’abord la page où ajouter le bloc.');return}const el=document.createElement('div');el.className='edi';el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Bloc de texte"><h2 style="font-size:24px">${b?'Modifier ce bloc':'Nouveau bloc sur cette page'}</h2><p><label for="bk-t">Type</label> <select id="bk-t"><option value="p">Paragraphe</option><option value="h3">Sous-titre</option><option value="blockquote">Encadré</option></select> <label for="bk-p">Place</label> <select id="bk-p"><option value="fin">En bas de la page</option><option value="debut">En haut de la page</option></select></p><label for="bk-x">Texte</label><textarea id="bk-x" style="min-height:150px"></textarea><p style="margin:10px 0 4px;font-weight:700;font-size:14px">Aperçu</p><div class="fmt-prev" id="bk-prev"></div><p class="aide" id="bk-m" aria-live="polite"></p><div class="row"><button class="btn f" id="bk-ok">Enregistrer</button>${b?'<button id="bk-del">Supprimer</button>':''}<button id="bk-non">Annuler</button></div></div>`;document.body.append(el);$('bk-t').value=b?.tag||'p';$('bk-p').value=b?.pos||'fin';const ta=$('bk-x'),prev=$('bk-prev');ta.value=b?.text||'';const majPrev=()=>{prev.innerHTML=window.adelFormatTexte(ta.value)||'<span style="opacity:.6">Rien à afficher pour l’instant.</span>'};window.adelBarreFormat(ta,majPrev);ta.oninput=majPrev;majPrev();ta.focus();
const envoie=async f=>{$('bk-m').textContent='Enregistrement…';$('bk-ok').disabled=true;try{await enreg(j=>{j.blocsPerso=f(j.blocsPerso||[])},'Bloc de texte');el.remove();bulle('Enregistré sur GitHub. Visible partout d’ici 1 minute.')}catch(e){$('bk-ok').disabled=false;$('bk-m').textContent='L’enregistrement n’a pas fonctionné. Ton texte est toujours là : réessaie.'}};
$('bk-ok').onclick=()=>{const text=ta.value.trim();if(!text){$('bk-m').textContent='Le texte est vide.';return}const n={...(b||{key:'blk-'+Date.now(),page}),tag:$('bk-t').value,pos:$('bk-p').value,text};envoie(L=>b?L.map(z=>z.key===b.key?n:z):[...L,n])};
if(b)$('bk-del').onclick=()=>{if(confirm('Supprimer définitivement ce bloc ?'))envoie(L=>L.filter(z=>z.key!==b.key))};$('bk-non').onclick=()=>el.remove();el.onkeydown=e=>{if(e.key==='Escape')el.remove()}};
const lib=u=>new Promise((ok,ko)=>{const x=document.createElement('script');x.src=u;x.onload=ok;x.onerror=ko;document.head.append(x)}),CDN='https://cdnjs.cloudflare.com/ajax/libs/';
let jsPDFPromise=null;
async function jsPDFClass(){if(window.jspdf?.jsPDF)return window.jspdf.jsPDF;if(!jsPDFPromise)jsPDFPromise=lib(CDN+'jspdf/2.5.1/jspdf.umd.min.js').then(()=>{if(!window.jspdf?.jsPDF)throw new Error('jsPDF indisponible');return window.jspdf.jsPDF}).catch(e=>{jsPDFPromise=null;throw e});return jsPDFPromise}
const pdfNettoie=s=>String(s??'').replace(/\u00ad/g,'').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u2026/g,'...').replace(/\u00a0/g,' ').replace(/[\u2022]/g,'-').replace(/\t/g,'    ');
function blocksTexte(t){
 const out=[];let quote=[];
 const flushQuote=()=>{if(quote.length){let q=quote.join(' ');const m=q.match(/^(À RETENIR|A RETENIR|ATTENTION|DÉFINITION|DEFINITION|EXEMPLE|MÉTHODE|METHODE|RÉFÉRENCE|REFERENCE|IMPORTANT)\s*[:：—-]\s*(.*)$/i);out.push({text:m?(m[2]||m[1]):q,callout:m?m[1]:'Note'});quote=[]}};
 for(const line of String(t||'').replace(/\r/g,'').split('\n')){
  const x=line.trim();
  if(!x){flushQuote();out.push({text:''});continue}
  const q=x.match(/^>\s?(.*)$/);if(q){quote.push(q[1]);continue}else flushQuote();
  const note=x.match(/^(?:\[?(NOTE|À RETENIR|A RETENIR|ATTENTION|DÉFINITION|DEFINITION|EXEMPLE|MÉTHODE|METHODE|RÉFÉRENCE|REFERENCE|POINT DE VIGILANCE|IMPORTANT)\]?\s*[:：—-]\s*)(.*)$/i);
  if(note){out.push({text:note[2]||note[1],callout:note[1].toLocaleLowerCase('fr')});continue}
  if(/^###\s/.test(x))out.push({text:x.slice(4),level:3});
  else if(/^##\s/.test(x))out.push({text:x.slice(3),level:2});
  else if(/^#\s/.test(x))out.push({text:x.slice(2),level:1});
  else if(/^[-•]\s/.test(x))out.push({text:'• '+x.slice(2),list:true});
  else if(/^\d+[.)]\s+/.test(x))out.push({text:x,list:true});
  else if(/^Note\s*:/i.test(x))out.push({text:x.replace(/^Note\s*:\s*/i,''),callout:'Note'});
  else out.push({text:x});
 }
 flushQuote();return out
}
function telechargerPDF(titre,meta,blocks,filename){return jsPDFClass().then(JsPDF=>{
 const doc=new JsPDF({orientation:'portrait',unit:'mm',format:'a4'}),W=210,H=297,M=18,usable=W-2*M;
 const C={ink:[29,31,38],muted:[99,103,112],green:[24,76,59],greenLight:[235,243,237],yellow:[255,230,0],yellowLight:[255,249,204],blue:[32,83,137],blueLight:[232,241,250],red:[150,54,47],redLight:[252,237,234],purple:[89,63,129],purpleLight:[243,238,250],line:[218,220,221],paper:[255,255,255]};
 let y=0,first=true;
 const clean=v=>pdfNettoie(v).replace(/\*\*(.*?)\*\*/g,'$1').replace(/__(.*?)__/g,'$1').replace(/\*(.*?)\*/g,'$1');
 const pageHeader=()=>{doc.setFillColor(...C.green);doc.rect(0,0,W,5,'F');doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...C.green);doc.text('ADeL',M,13);doc.setFont('helvetica','normal');doc.setTextColor(...C.muted);doc.text('ACADÉMIE DE DROIT EN LIGNE',M+13,13);doc.setDrawColor(...C.line);doc.line(M,17,W-M,17)};
 const addPage=()=>{doc.addPage();pageHeader();y=26;first=false};
 const ensure=h=>{if(y+h>H-22)addPage()};
 const linesFor=(v,size,width=usable)=>{doc.setFont('helvetica','normal');doc.setFontSize(size);return doc.splitTextToSize(clean(v),width)};
 const para=(value,{size=10.3,bold=false,color=C.ink,indent=0,after=3,leading=1.42}={})=>{
  const v=clean(value);if(!v){y+=2;return}
  doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);doc.setTextColor(...color);
  const lines=doc.splitTextToSize(v,usable-indent),lh=size*0.3528*leading+0.7;
  for(const line of lines){ensure(lh);doc.text(line,M+indent,y);y+=lh}y+=after;
 };
 const callout=(kind,value)=>{
  const k=String(kind||'Note').toLocaleLowerCase('fr');
  let fill=C.greenLight,accent=C.green,label='NOTE';
  if(k.includes('retenir')||k.includes('important')){fill=C.yellowLight;accent=[126,100,0];label='À RETENIR'}
  else if(k.includes('attention')||k.includes('vigilance')){fill=C.redLight;accent=C.red;label='ATTENTION'}
  else if(k.includes('déf')||k.includes('def')){fill=C.blueLight;accent=C.blue;label='DÉFINITION'}
  else if(k.includes('exemple')){fill=C.purpleLight;accent=C.purple;label='EXEMPLE'}
  else if(k.includes('méthode')||k.includes('methode')){fill=C.blueLight;accent=C.blue;label='MÉTHODE'}
  else if(k.includes('référence')||k.includes('reference')){fill=[242,242,242];accent=C.muted;label='RÉFÉRENCE'}
  const textLines=linesFor(value,9.6,usable-12),lh=9.6*0.3528*1.42+0.7,total=11+textLines.length*lh+7;
  if(total>H-52){para(label+' : '+value,{size:9.6,color:accent,after:4});return}
  ensure(total);doc.setFillColor(...fill);doc.setDrawColor(...fill);doc.roundedRect(M,y,usable,total,2,2,'F');doc.setFillColor(...accent);doc.roundedRect(M,y,1.8,total,0.8,0.8,'F');
  doc.setFont('helvetica','bold');doc.setFontSize(7.5);doc.setTextColor(...accent);doc.text(label,M+6,y+6.2);
  doc.setFont('helvetica','normal');doc.setFontSize(9.6);doc.setTextColor(...C.ink);let yy=y+12;
  for(const line of textLines){doc.text(line,M+6,yy);yy+=lh}y+=total+5;
 };
 doc.setFillColor(...C.green);doc.rect(0,0,W,7,'F');
 doc.setFillColor(...C.yellow);doc.rect(M,19,3,28,'F');
 doc.setFont('helvetica','bold');doc.setFontSize(9);doc.setTextColor(...C.green);doc.text('ADeL  /  ACADÉMIE DE DROIT EN LIGNE',M+8,23);
 doc.setFont('helvetica','bold');doc.setFontSize(21);doc.setTextColor(...C.ink);
 const titleLines=doc.splitTextToSize(clean(titre),usable-10);let ty=34;for(const line of titleLines){doc.text(line,M+8,ty);ty+=9}
 y=Math.max(54,ty+3);
 if(meta){const ml=doc.splitTextToSize(clean(meta),usable-10);doc.setFont('helvetica','normal');doc.setFontSize(8.7);doc.setTextColor(...C.muted);for(const line of ml){doc.text(line,M+8,y);y+=4.1}}
 y+=5;doc.setDrawColor(...C.yellow);doc.setLineWidth(1.2);doc.line(M,y,W-M,y);y+=9;
 for(const b of (blocks||[])){
  if(b.callout){callout(b.callout,b.text);continue}
  const v=clean(b.text||'');if(!v){y+=2;continue}
  if(b.level===1){ensure(17);y+=2;doc.setFillColor(...C.greenLight);doc.roundedRect(M,y,usable,10,1.5,1.5,'F');doc.setFillColor(...C.green);doc.rect(M,y,2,10,'F');doc.setFont('helvetica','bold');doc.setFontSize(13.2);doc.setTextColor(...C.green);const ls=doc.splitTextToSize(v,usable-12);let yy=y+6.8;for(const line of ls){ensure(8);doc.text(line,M+6,yy);yy+=6.5}y=yy+4}
  else if(b.level===2){ensure(14);y+=2;doc.setFont('helvetica','bold');doc.setFontSize(11.6);doc.setTextColor(...C.ink);const ls=doc.splitTextToSize(v,usable);for(const line of ls){ensure(7);doc.text(line,M,y);y+=5.8}doc.setDrawColor(...C.yellow);doc.setLineWidth(0.9);doc.line(M,y-1.5,M+20,y-1.5);y+=4.5}
  else if(b.level===3){ensure(11);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(...C.green);const ls=doc.splitTextToSize(v,usable);for(const line of ls){ensure(6);doc.text(line,M,y);y+=5.1}y+=2.5}
  else if(b.list)para(v,{size:10.1,indent:4,after:2.5,leading:1.42});
  else para(v,{size:10.2,after:3.2,leading:1.44});
 }
 const totalPages=doc.getNumberOfPages();
 for(let p=1;p<=totalPages;p++){doc.setPage(p);doc.setDrawColor(...C.line);doc.setLineWidth(0.4);doc.line(M,H-13,W-M,H-13);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(...C.muted);doc.text('ADeL - Académie de droit en ligne - Droit sénégalais',M,H-8.5);doc.text('Page '+p+' / '+totalPages,W-M,H-8.5,{align:'right'})}
 doc.save(filename);return true;
})}
async function exporterTextePDF(code){
 const tt=CT[code];if(!tt)return;
 const T=await textes(code);if(!Array.isArray(T)||!T.length)return;
 const blocks=[];
 for(const a of T){
  if(Array.isArray(a[4]))for(const h of a[4])blocks.push({text:h[1],level:h[0]<=1?1:h[0]<=2?2:3});
  const label=a[0]==='texte'?'Texte':('Article '+nomA(a[0])+(a[3]?'. '+a[3]:''));
  blocks.push({text:label,level:3});
  for(const line of String(a[1]||'').split('\n')){const x=line.trim();if(x)blocks.push({text:x,list:/^([-•]|\d+[°.)])/.test(x)})}
  if(a[2])blocks.push({text:a[2],callout:'Note'});
 }
 await telechargerPDF(tt.t,[tt.v,tt.s,T.length+' articles'].filter(Boolean).join(' · '),blocks,(code||'texte')+'.pdf');
}
async function exporterDocPDF(id){
 const a=AJ.find(z=>z.id===id);if(!a)return;
 const t=await corpsAj(id);
 await telechargerPDF(a.titre,[a.source,a.date,a.domaine,a.niveau].filter(Boolean).join(' · '),blocksTexte(t),'adel-'+(a.id||'document')+'.pdf');
}
document.addEventListener('click',e=>{
 const bd=e.target.closest('[data-export-doc]');
 if(bd){e.preventDefault();exporterDocPDF(bd.dataset.exportDoc).catch(()=>bulle('L’export PDF n’a pas pu démarrer. Vérifie ta connexion.'));return}
});

let gNiv=null,gMat=null,gTyp=null,gRay=null,gEdit=null,gAj=null,gCas=null,gTexte=null,gExpl=null;
function gestion(){
$('gestion')?.classList.toggle('is-admin',!!proprio);
const el=$('gcorps');
if(!proprio){
 el.innerHTML=`<p>${etat==='cle'?'La clé enregistrée a été révoquée ou refusée.':etat==='erreur'?'La vérification n\'a pas abouti. Vérifie ta connexion, puis réessaie.':'Connecte-toi avec ton identifiant et ta clé GitHub pour ajouter des documents, modifier les textes ou gérer les niveaux.'}</p><label for="gd">Dépôt (propriétaire/nom)</label><input type="text" id="gd" value="${acces?.d||'adeletudiants-svg/adel'}"><label for="gk">Clé (fine-grained token, lecture et écriture sur Contents)</label><input type="password" id="gk" autocomplete="off"><div class="row"><button class="btn f" id="go">Connexion</button></div><p class="aide" id="gm" aria-live="polite"></p>`;
 $('go').onclick=async()=>{const d=$('gd').value.trim(),k=$('gk').value.trim();if(!d||!k)return;$('gm').textContent='Vérification…';acces={d,k};try{await entre();sessionStorage.setItem(AC,JSON.stringify(acces))}catch(e){acces=null;$('gm').textContent=e.s===403?'Cette clé n\'a pas le droit d\'écrire sur le dépôt.':'Identifiant ou clé refusé.'}};
 return;
}
const types=['audio','cours','fiche','revision','support','methode','article','decision','cas','quiz','cartes','annot','code'];
const rayOptions=D.biblio.filter(b=>!b.perso&&b.k!=='jurisprudence'&&b.k!=='expliques').concat(D.biblio.filter(b=>b.perso));
const nivOpts=Object.values(LV).map(v=>`<option value="${E(v[0])}">${E(v[0])}</option>`).join('');
const matOpts=Object.values(MAT).map(v=>`<option value="${E(v[0])}">${E(v[0])}</option>`).join('');
const allAJ=window.ADEL_AJ_ALL||AJ;
const curTab=window._adelGTab||'biblio';
el.innerHTML=`
<div class="row" style="margin-bottom:16px"><button class="btn" id="gdeco">Se déconnecter</button><button class="btn" id="gpub">Publier / actualiser</button><span class="aide" id="gmsg" aria-live="polite"></span></div>
<nav class="gtabs" role="tablist" aria-label="Sections de gestion">
  <button type="button" role="tab" data-gtab="biblio" aria-selected="${curTab==='biblio'}">Bibliothèque (${allAJ.length})</button>
  <button type="button" role="tab" data-gtab="cours" aria-selected="${curTab==='cours'}">Cours &amp; Cartes</button>
  <button type="button" role="tab" data-gtab="com" aria-selected="${curTab==='com'}">Communauté</button>
  <button type="button" role="tab" data-gtab="reglages" aria-selected="${curTab==='reglages'}">Réglages<span class="avis-badge" id="g-avis-badge" hidden>0</span></button>
</nav>
<div class="avis-alert" id="g-avis-alert" hidden><span id="g-avis-alert-txt"></span><button type="button" class="btn f" id="g-avis-open" style="min-height:36px;padding:6px 12px">Voir les avis</button></div>
<section class="st" data-gsec="reglages"><h2>Modifier les textes sur place</h2><p class="aide">Ouvre la page voulue, touche « Modifier les textes » puis « + Ajouter un bloc ». Pour une carte mentale, ouvre-la puis touche « Modifier » en plein écran.</p></section>
<section class="st" data-gsec="biblio">
  <details class="g-add">
    <summary>+ Ajouter une ressource (PDF, texte, audio, décision)</summary>
  <div class="deux">
    <div><label for="gtype">Type</label><select id="gtype">${types.map(t=>`<option value="${t}">${TYA[t]?.[0]||t}</option>`).join('')}</select></div>
    <div><label for="gniv">Niveau</label><select id="gniv"><option value="">Aucun</option>${nivOpts}</select></div>
  </div>
  <div class="deux">
    <div><label for="gmat">Matière</label><input type="text" id="gmat" list="gmat-list" placeholder="Ex. Droit des contrats"><datalist id="gmat-list">${matOpts}</datalist></div>
    <div><label for="gdom">Domaine (bibliothèque)</label><input type="text" id="gdom" placeholder="Ex. Droit civil"></div>
  </div>
  <label for="gt">Titre</label><input type="text" id="gt">
  <label for="gdesc">Description courte</label><input type="text" id="gdesc">
  <div class="deux">
    <div><label for="gsource">Source / Juridiction</label><input type="text" id="gsource"></div>
    <div><label for="gdate">Date</label><input type="text" id="gdate"></div>
  </div>
  <div class="deux">
    <div><label for="gray">Rayon (si texte de loi)</label><select id="gray">${rayOptions.map(r=>`<option value="${E(r.k)}">${E(r.t)}</option>`).join('')}</select></div>
    <div><label for="gremp">Remplace un texte existant (clé)</label><input type="text" id="gremp" placeholder="Ex. cocc"></div>
  </div>
  <label for="gfich">Fichier (PDF, audio ou texte)</label><input type="file" id="gfich">
  <label for="gtxt">Texte / contenu</label><textarea id="gtxt"></textarea>
  <div class="row"><button class="btn f" id="gaj">Enregistrer la ressource</button></div>
  <p class="aide" id="gajm" aria-live="polite"></p>
  </details>
</section>
<section class="st" id="adel-masques-panel" data-gsec="reglages">
  <h2>Blocs masqués</h2>
  <ul class="liste" id="adel-masques-list"></ul>
</section>
<section class="st" data-gsec="biblio">
  <h2>Ressources enregistrées (${allAJ.length})</h2>
  <div class="gfilt">
    <input type="search" id="gsearch" placeholder="Chercher par titre, type ou matière..." aria-label="Filtrer les ressources">
    <button type="button" data-gf="tout" aria-pressed="true">Tout</button>
    <button type="button" data-gf="vis" aria-pressed="false">Visibles</button>
    <button type="button" data-gf="masq" aria-pressed="false">Masqués</button>
    <button type="button" data-gf="code" aria-pressed="false">Codes</button>
  </div>
  <ul class="liste" id="gliste">${allAJ.map(a=>{const estVis=estAjVisible(a),pdfUrl=a.pdf||(a.fichierOriginal&&/\.pdf(?:$|[?#])/i.test(a.fichierOriginal)?a.fichierOriginal:''),qtxt=E((a.titre+' '+(TYA[a.type]?.[0]||a.type)+' '+(a.matiere||'')+' '+(a.niveau||'')).toLowerCase());return `<li data-gitem data-gtype="${E(a.type)}" data-gvis="${estVis?'1':'0'}" data-gq="${qtxt}"><span style="min-width:0"><b>${E(a.titre)}</b><br><small>${E(TYA[a.type]?.[0]||a.type)}${a.matiere||a.niveau?' · '+E(a.matiere||a.niveau):''}${a.texteDisponible?' · texte':''}${a.type==='code'?(estVis?' · <b style="color:#1a8f4c">Visible</b>':' · <b style="color:#b42318">Masqué</b>'):''}</small></span><details class="g-menu"><summary aria-label="Actions pour ${E(a.titre)}" title="Actions">⋮</summary><div class="g-menu-pop">${pdfUrl?`<a href="${E(pdfUrl)}" target="_blank" rel="noopener">Voir le PDF</a>`:`<a href="#doc-${E(a.id)}">Ouvrir la fiche</a>`}${a.type==='code'?`<button type="button" data-vis="${E(a.id)}">${estVis?'Masquer':'Rendre visible'}</button>`:''}${a.type!=='audio'?`<button type="button" data-edit="${E(a.id)}">Modifier le texte</button>`:''}<button type="button" class="g-del" data-supp="${E(a.id)}">Supprimer</button></div></details></li>`}).join('')}</ul>
  <div class="gpager" id="gpager"></div>
</section>`;
const applyGTab=t=>{
  window._adelGTab=t;
  el.querySelectorAll('[data-gtab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.gtab===t)));
  const gRoot=$('gestion');
  if(!gRoot)return;
  gRoot.querySelectorAll('section.st').forEach(sec=>{
    let role=sec.dataset.gsec||'';
    if(!role){
      const ht=(sec.querySelector('h2')?.textContent||'').toLowerCase();
      if(ht.includes('carte'))role='cours';
      else if(ht.includes('communaut'))role='com';
      else if(ht.includes('retirer les anciens'))role='__dup';
      else role='reglages';
    }
    sec.dataset.gtabHide=(role==='__dup'||role!==t)?'1':'0';
  });
};
el.querySelectorAll('[data-gtab]').forEach(b=>b.onclick=()=>applyGTab(b.dataset.gtab));
setTimeout(()=>applyGTab(window._adelGTab||'biblio'),0);
if(typeof avis==='function'){
  avis({action:'stats'}).then(r=>{
    const n=Number(r.non_vus||0),bd=$('g-avis-badge'),al=$('g-avis-alert'),tx=$('g-avis-alert-txt');
    if(bd){bd.textContent=String(n);bd.hidden=!n}
    if(al&&tx){tx.textContent=n>1?`Vous avez ${n} nouveaux avis ou messages privés non lus.`:'Vous avez 1 nouvel avis ou message privé non lu.';al.hidden=!n}
  }).catch(()=>{});
}
if($('g-avis-open'))$('g-avis-open').onclick=()=>{applyGTab('reglages');$('ad-c')?.scrollIntoView({behavior:'smooth',block:'center'});$('ad-c')?.focus()};
let gFilt='tout',gPage=1;
const G_PER_PAGE=10;
const applyGFilt=(resetPage)=>{
  if(resetPage)gPage=1;
  const q=($('gsearch')?.value||'').trim().toLowerCase();
  const matched=[];
  el.querySelectorAll('#gliste [data-gitem]').forEach(li=>{
    const okQ=!q||(li.dataset.gq||'').includes(q);
    const okF=gFilt==='tout'||(gFilt==='vis'&&li.dataset.gvis==='1')||(gFilt==='masq'&&li.dataset.gvis==='0')||(gFilt==='code'&&li.dataset.gtype==='code');
    if(okQ&&okF)matched.push(li);
    li.style.display='none';
  });
  const totalPages=Math.max(1,Math.ceil(matched.length/G_PER_PAGE));
  if(gPage>totalPages)gPage=totalPages;
  const start=(gPage-1)*G_PER_PAGE;
  matched.slice(start,start+G_PER_PAGE).forEach(li=>{li.style.display=''});
  const pg=$('gpager');
  if(pg){
    if(matched.length<=G_PER_PAGE){pg.innerHTML=matched.length?`<span>${matched.length} texte${matched.length>1?'s':''}</span>`:'<span>Aucun résultat.</span>'}
    else{
      pg.innerHTML=`<button type="button" data-gp="prev" ${gPage<=1?'disabled':''}>← Précédent</button><span>Page ${gPage} / ${totalPages} (${matched.length})</span><button type="button" data-gp="next" ${gPage>=totalPages?'disabled':''}>Suivant →</button>`;
      pg.querySelector('[data-gp="prev"]')?.addEventListener('click',()=>{if(gPage>1){gPage--;applyGFilt(false);$('gliste')?.scrollIntoView({behavior:'smooth',block:'start'})}});
      pg.querySelector('[data-gp="next"]')?.addEventListener('click',()=>{if(gPage<totalPages){gPage++;applyGFilt(false);$('gliste')?.scrollIntoView({behavior:'smooth',block:'start'})}});
    }
  }
};
applyGFilt(true);
if($('gsearch'))$('gsearch').oninput=()=>applyGFilt(true);
el.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>{gFilt=b.dataset.gf;el.querySelectorAll('[data-gf]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.gf===gFilt)));applyGFilt(true)});
$('gdeco').onclick=()=>{sessionStorage.removeItem(AC);acces=null;proprio=false;db=null;location.hash='accueil';location.reload()};
$('gpub').onclick=async()=>{$('gmsg').textContent='Actualisation…';try{await entre();$('gmsg').textContent='À jour.'}catch(e){$('gmsg').textContent='Erreur.'}};
const paintMasques=()=>{const ul=$('adel-masques-list');if(!ul)return;const L=window.ADEL_MASQUES||[];ul.innerHTML=L.length?L.map((k,i)=>`<li><span>${E(k)}</span><button data-unmask="${i}">Réafficher</button></li>`).join(''):'<li><span>Aucun bloc masqué.</span></li>'};
paintMasques();
$('adel-masques-list').onclick=async e=>{const b=e.target.closest('[data-unmask]');if(!b)return;const idx=+b.dataset.unmask;window.ADEL_MASQUES.splice(idx,1);try{await enreg(j=>{j.masques=window.ADEL_MASQUES},'Bloc réaffiché')}catch(err){bulle('Réaffichage impossible en ligne. Recharge la page et réessaie.')}window.adelApplMasques?.();paintMasques()};
$('gaj').onclick=async()=>{
  const titre=$('gt').value.trim();if(!titre){$('gajm').textContent='Titre requis.';return}
  const type=$('gtype').value,niveau=$('gniv').value,matiere=$('gmat').value.trim(),domaine=$('gdom').value.trim(),desc=$('gdesc').value.trim(),source=$('gsource').value.trim(),date=$('gdate').value.trim(),rayonK=$('gray').value,remplace=$('gremp').value.trim();
  const f=$('gfich').files[0];let texte=$('gtxt').value;
  if(f&&!/\.(pdf|mp3|m4a|wav|ogg|aac|txt|md|docx)$/i.test(f.name)){$('gajm').textContent='Type de fichier refusé (PDF, audio, texte ou Word).';return}
  const id='r'+Date.now().toString(36),maj=Date.now();
  const item={id,type,titre,niveau,matiere,domaine,desc,source,date,rayon:rayonK,remplace,maj,texteDisponible:!!texte.trim()};
  $('gajm').textContent='Enregistrement…';
  try{
    if(f){
      const b64f=await lit64(f);
      const ext=(f.name.split('.').pop()||'bin').toLowerCase();
      const path=`ajouts/${id}.${ext}`;
      await ecritB(path,b64f,'Fichier '+titre);
      item.pdf=path;item.fichierOriginal=path;item.originalNom=f.name;
      if(type==='audio')item.fichier=path;
    }
    if(texte.trim()){await ecrit(`ajouts/${id}.txt`,texte,'Texte '+titre);frais[id]=texte}
    await enreg(j=>{j.ajouts.unshift(item)},'Ajout '+titre);
    $('gajm').textContent='Ressource enregistrée.';
    gestion();
  }catch(e){$('gajm').textContent="Erreur lors de l'enregistrement."}
};
const ouvreEditeurAjout=async a=>{
  const el=document.createElement('div');el.className='edi';
  el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Modifier le texte" style="width:min(880px,96vw);max-height:92vh;overflow:auto;display:flex;flex-direction:column;gap:10px">`
    +`<div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><h2 style="margin:0;font-size:21px">Modifier la version texte</h2><button type="button" class="croix" data-x aria-label="Fermer">✕</button></div>`
    +`<label for="ea-t" style="margin:0">Titre (sert aussi à nommer le PDF)</label><input type="text" id="ea-t" value="${E(a.titre||'')}">`
    +`<label for="ea-c" style="margin:0">Contenu texte modifiable (<code>ajouts/${E(a.id)}.txt</code>)</label>`
    +`<textarea id="ea-c" style="min-height:46vh;font-family:ui-monospace,Consolas,monospace;font-size:13.5px;line-height:1.5;white-space:pre-wrap" placeholder="Chargement du texte…"></textarea>`
    +`<p class="aide" id="ea-m" aria-live="polite" style="margin:0">Chargement…</p>`
    +`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">`
    +`<span style="display:flex;gap:8px;flex-wrap:wrap">${a.pdf||(a.fichierOriginal&&/\.pdf(?:$|[?#])/i.test(a.fichierOriginal))?`<a class="btn" href="${E(a.pdf||a.fichierOriginal)}" target="_blank" rel="noopener">Voir le PDF</a>`:''}<button type="button" class="btn" id="ea-dl">Télécharger en .txt</button></span>`
    +`<span style="display:flex;gap:8px"><button type="button" class="btn" data-x>Annuler</button><button type="button" class="btn f" id="ea-ok">Enregistrer sur GitHub</button></span>`
    +`</div></div>`;
  document.body.append(el);
  const ta=el.querySelector('#ea-c'),ti=el.querySelector('#ea-t'),msg=el.querySelector('#ea-m');
  window.adelBarreFormat?.(ta);
  const fermer=()=>el.remove();
  el.querySelectorAll('[data-x]').forEach(x=>x.onclick=fermer);
  el.onkeydown=ev=>{if(ev.key==='Escape')fermer()};
  try{
    let txt='';
    if(frais[a.id]!=null){txt=frais[a.id]}
    else if(a.texteDisponible){
      const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),7000);
      try{
        const r=await fetch(`ajouts/${encodeURIComponent(a.id)}.txt?v=${Date.now()}`,{cache:'no-cache',signal:ac.signal});
        if(r.ok)txt=await r.text();
      }catch(_){
        txt=await corpsAj(a.id).catch(()=>'');
      }finally{clearTimeout(tm)}
    }
    ta.value=txt;el.removeAttribute('aria-busy');
    if(txt&&txt.length>150000){msg.textContent='Texte volumineux ('+Math.round(txt.length/1000)+' ko) chargé. Prêt à modifier.'}
    else{msg.textContent=txt?'Prêt. Chaque enregistrement met aussi à jour le PDF via GitHub Actions.':'Aucun fichier texte enregistré pour l’instant : colle ou saisis le texte ici.'}
  }catch(err){msg.textContent='Impossible de charger le texte existant. Tu peux le coller ici et enregistrer.'}
  el.querySelector('#ea-dl').onclick=()=>{
    const blob=new Blob([ta.value],{type:'text/plain;charset=utf-8'});
    const u=URL.createObjectURL(blob),ln=document.createElement('a');
    ln.href=u;ln.download=(ti.value.trim()||a.id).replace(/[^a-zA-Z0-9À-ÿ _-]+/g,'').trim()+'.txt';
    document.body.append(ln);ln.click();ln.remove();setTimeout(()=>URL.revokeObjectURL(u),20000);
  };
  el.querySelector('#ea-ok').onclick=async()=>{
    const nvTitre=ti.value.trim();if(!nvTitre){msg.textContent='Le titre est requis.';return}
    const nvTexte=ta.value;
    msg.textContent='Enregistrement sur GitHub…';
    try{
      await ecrit(`ajouts/${a.id}.txt`,nvTexte,'Texte modifié : '+nvTitre);
      frais[a.id]=nvTexte;
      await enreg(j=>{const z=(j.ajouts||[]).find(x=>x.id===a.id);if(z){z.titre=nvTitre;z.texteDisponible=!!nvTexte.trim();z.maj=Date.now()}},'Mise à jour '+nvTitre);
      if(typeof bulle==='function')bulle('Texte enregistré ! Le PDF va se régénérer automatiquement.');
      fermer();gestion();
    }catch(err){msg.textContent='Erreur lors de la sauvegarde sur GitHub. Vérifie ta connexion et ta clé.'}
  };
};
document.addEventListener('click',ev=>{if(!ev.target.closest('.g-menu'))document.querySelectorAll('#gliste details.g-menu[open]').forEach(d=>d.removeAttribute('open'))});
$('gliste').onclick=async e=>{
  const dm=e.target.closest('details.g-menu');
  if(dm&&e.target.closest('summary'))document.querySelectorAll('#gliste details.g-menu[open]').forEach(d=>{if(d!==dm)d.removeAttribute('open')});
  const bv=e.target.closest('[data-vis]');
  if(bv){const id=bv.dataset.vis,item=(window.ADEL_AJ_ALL||[]).find(z=>z.id===id);const visSet=new Set(window.ADEL_AJ_VIS||[]),masqSet=new Set(window.ADEL_AJ_MASQ||[]);const show=!estAjVisible(item);if(show){visSet.add(id);masqSet.delete(id)}else{visSet.delete(id);masqSet.add(id)}try{await enreg(j=>{j.ajoutsVisibles=[...visSet];j.ajoutsMasques=[...masqSet]},(show?'Afficher ':'Masquer ')+id);bulle(show?'Texte rendu visible sur le site.':'Texte masqué du public.');gestion()}catch(err){bulle('Erreur lors de la mise à jour. Vérifie ta connexion.')}return}
  const be=e.target.closest('[data-edit]');
  if(be){const a=(window.ADEL_AJ_ALL||AJ).find(z=>z.id===be.dataset.edit);if(a)ouvreEditeurAjout(a);return}
  const b=e.target.closest('[data-supp]');if(!b)return;const id=b.dataset.supp;const a=(window.ADEL_AJ_ALL||AJ).find(z=>z.id===id);if(!confirm('Supprimer « '+(a?.titre||id)+' » ?'))return;try{await enreg(j=>{j.ajouts=j.ajouts.filter(z=>z.id!==id)},'Suppression '+id);if(a?.texteDisponible)await efface(`ajouts/${id}.txt`).catch(()=>{});if(a?.fichierOriginal)await efface(a.fichierOriginal).catch(()=>{});gestion()}catch(err){bulle('Erreur lors de la suppression. Vérifie ta connexion.')}
};
}

window.ADEL_CM=window.ADEL_CM||{};
window.ADEL_CM_ORIG=window.ADEL_CM_ORIG||{};
window.adelApplCM=function(){
  for(const k in D){
    if(!D[k]||typeof D[k]!=='object')continue;
    if(D[k].carte&&!(k in window.ADEL_CM_ORIG))window.ADEL_CM_ORIG[k]=JSON.parse(JSON.stringify(D[k].carte));
    if(window.ADEL_CM&&window.ADEL_CM[k])D[k].carte=JSON.parse(JSON.stringify(window.ADEL_CM[k]));
    else if(k in window.ADEL_CM_ORIG)D[k].carte=JSON.parse(JSON.stringify(window.ADEL_CM_ORIG[k]));
  }
  if(typeof tab!=='undefined'&&tab==='carte'&&typeof m!=='undefined'&&D[m]?.carte&&!$('matiere')?.hidden){
    cle='';carteM(D[m].carte);
  }
};
window.adelOuvrirEditeurCM=function(matKey){
  const mats=Object.keys(D).filter(k=>D[k]&&typeof D[k]==='object'&&D[k].titre&&Array.isArray(D[k].fiches));
  let cur=matKey&&mats.includes(matKey)?matKey:mats[0];
  if(!cur){bulle('Aucune matière trouvée.');return}
  const cloneCM=k=>JSON.parse(JSON.stringify(D[k]?.carte||[D[k]?.titre||'Carte mentale',[['Nouvelle branche',[['Sous-branche',['Point 1','Point 2']]],'#2456e6']]]));
  let data=cloneCM(cur);
  const el=document.createElement('div');el.className='edi';
  el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Éditeur de cartes mentales" style="width:min(920px,96vw);max-height:92vh;overflow:auto;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0;font-size:22px">Éditeur de cartes mentales</h2><button type="button" class="croix" data-x aria-label="Fermer">✕</button></div>
    <p style="margin:0;display:flex;flex-wrap:wrap;gap:10px;align-items:center"><label for="cm-mat" style="margin:0;font-weight:700">Matière</label><select id="cm-mat" style="flex:1 1 240px">${mats.map(k=>`<option value="${E(k)}" ${k===cur?'selected':''}>${E(D[k].titre)}</option>`).join('')}</select></p>
    <p style="margin:0"><label for="cm-tit" style="font-weight:700">Titre central</label><input type="text" id="cm-tit" value=""></p>
    <div id="cm-branches" style="display:grid;gap:12px"></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" class="btn" id="cm-add-b">+ Ajouter une branche</button><button type="button" class="btn" id="cm-reset" style="margin-left:auto">Rétablir d’origine</button></div>
    <p class="aide" id="cm-msg" aria-live="polite" style="margin:0"></p>
    <div class="row" style="justify-content:flex-end;gap:8px"><button type="button" class="btn" data-x>Annuler</button><button type="button" class="btn f" id="cm-save">Enregistrer sur GitHub</button></div>
  </div>`;
  document.body.append(el);
  const bWrap=el.querySelector('#cm-branches'),titIn=el.querySelector('#cm-tit'),msg=el.querySelector('#cm-msg');
  const close=()=>el.remove();
  el.querySelectorAll('[data-x]').forEach(x=>x.onclick=close);
  el.onkeydown=ev=>{if(ev.key==='Escape')close()};
  const palette=['#2456e6','#d9048e','#00804a','#d14b00','#7b2ff2','#0a7690'];
  const paint=()=>{
    titIn.value=data[0]||'';
    const brs=Array.isArray(data[1])?data[1]:(data[1]=[]);
    bWrap.innerHTML=brs.map((b,bi)=>{
      const col=b[2]||palette[bi%palette.length];
      const subs=Array.isArray(b[1])?b[1]:(b[1]=[]);
      return `<fieldset style="border:2px solid ${E(col)};border-radius:14px;padding:12px;margin:0;background:light-dark(#faf9fd,#1e1a2c)">
        <legend style="padding:0 6px;font-weight:800;color:${E(col)}">Branche ${bi+1}</legend>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px">
          <input type="text" data-bname="${bi}" value="${E(b[0]||'')}" placeholder="Nom de la branche" style="flex:1 1 200px">
          <input type="color" data-bcol="${bi}" value="${E(col)}" title="Couleur de la branche" style="width:44px;height:44px;padding:2px;border:2px solid var(--line);border-radius:8px;cursor:pointer">
          <button type="button" class="btn" data-bup="${bi}" ${bi===0?'disabled':''} title="Monter" style="min-height:40px;padding:4px 10px">↑</button>
          <button type="button" class="btn" data-bdn="${bi}" ${bi===brs.length-1?'disabled':''} title="Descendre" style="min-height:40px;padding:4px 10px">↓</button>
          <button type="button" class="btn" data-bdel="${bi}" style="min-height:40px;padding:4px 10px;color:#b42318">Supprimer</button>
        </div>
        <div style="display:grid;gap:8px;padding-left:8px;border-left:3px solid ${E(col)}">
          ${subs.map((s,si)=>`<div style="background:var(--bg);border:1.5px solid var(--line);border-radius:10px;padding:10px">
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
              <input type="text" data-sname="${bi}:${si}" value="${E(s[0]||'')}" placeholder="Titre de la sous-branche" style="flex:1 1 auto">
              <button type="button" class="btn" data-sdel="${bi}:${si}" style="min-height:38px;padding:4px 10px;color:#b42318">✕</button>
            </div>
            <textarea data-spts="${bi}:${si}" rows="3" placeholder="Un point par ligne" style="width:100%;font:inherit;font-size:14.5px;padding:8px 10px;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)">${E((s[1]||[]).join('\n'))}</textarea>
          </div>`).join('')}
          <button type="button" class="btn" data-sadd="${bi}" style="justify-self:start;min-height:38px;padding:6px 12px;font-size:14px">+ Ajouter une sous-branche</button>
        </div>
      </fieldset>`;
    }).join('')||'<p>Aucune branche. Clique sur « + Ajouter une branche ».</p>';
  };
  const syncFromDOM=()=>{
    data[0]=titIn.value.trim()||D[cur].titre;
    bWrap.querySelectorAll('[data-bname]').forEach(x=>{const bi=+x.dataset.bname;if(data[1][bi])data[1][bi][0]=x.value});
    bWrap.querySelectorAll('[data-bcol]').forEach(x=>{const bi=+x.dataset.bcol;if(data[1][bi])data[1][bi][2]=x.value});
    bWrap.querySelectorAll('[data-sname]').forEach(x=>{const[bi,si]=x.dataset.sname.split(':').map(Number);if(data[1][bi]?.[1]?.[si])data[1][bi][1][si][0]=x.value});
    bWrap.querySelectorAll('[data-spts]').forEach(x=>{const[bi,si]=x.dataset.spts.split(':').map(Number);if(data[1][bi]?.[1]?.[si])data[1][bi][1][si][1]=x.value.split('\n').map(l=>l.trim()).filter(Boolean)});
  };
  el.querySelector('#cm-mat').onchange=ev=>{cur=ev.target.value;data=cloneCM(cur);msg.textContent='';paint()};
  el.querySelector('#cm-add-b').onclick=()=>{syncFromDOM();data[1].push(['Nouvelle branche',[['Sous-branche',['Point 1']]],palette[data[1].length%palette.length]]);paint()};
  bWrap.onclick=ev=>{
    const bdel=ev.target.closest('[data-bdel]'),bup=ev.target.closest('[data-bup]'),bdn=ev.target.closest('[data-bdn]'),sadd=ev.target.closest('[data-sadd]'),sdel=ev.target.closest('[data-sdel]');
    if(!bdel&&!bup&&!bdn&&!sadd&&!sdel)return;
    syncFromDOM();
    if(bdel){const bi=+bdel.dataset.bdel;if(confirm('Supprimer cette branche ?'))data[1].splice(bi,1)}
    else if(bup){const bi=+bup.dataset.bup;if(bi>0)[data[1][bi-1],data[1][bi]]=[data[1][bi],data[1][bi-1]]}
    else if(bdn){const bi=+bdn.dataset.bdn;if(bi<data[1].length-1)[data[1][bi],data[1][bi+1]]=[data[1][bi+1],data[1][bi]]}
    else if(sadd){const bi=+sadd.dataset.sadd;data[1][bi][1].push(['Sous-branche',['Point 1']])}
    else if(sdel){const[bi,si]=sdel.dataset.sdel.split(':').map(Number);data[1][bi][1].splice(si,1)}
    paint();
  };
  el.querySelector('#cm-save').onclick=async()=>{
    syncFromDOM();
    const cleaned=[data[0],(data[1]||[]).filter(b=>String(b[0]||'').trim()).map(b=>[b[0].trim(),(b[1]||[]).filter(s=>String(s[0]||'').trim()).map(s=>[s[0].trim(),(s[1]||[]).filter(Boolean)]),b[2]||'#2456e6'])];
    msg.textContent='Enregistrement sur GitHub…';
    try{
      await enreg(j=>{j.cartesMentales||={};j.cartesMentales[cur]=cleaned},'Carte mentale : '+cur);
      msg.textContent='Enregistrée sur GitHub ! Visible partout d’ici 1 minute.';
      bulle('Carte mentale enregistrée.');
    }catch(e){msg.textContent='Erreur : vérifie ta connexion et ta clé GitHub.'}
  };
  el.querySelector('#cm-reset').onclick=async()=>{
    if(!confirm('Rétablir la carte mentale d’origine pour « '+D[cur].titre+' » ?'))return;
    msg.textContent='Rétablissement…';
    try{
      await enreg(j=>{if(j.cartesMentales)delete j.cartesMentales[cur]},'Rétablir carte mentale : '+cur);
      data=cloneCM(cur);paint();msg.textContent='Carte mentale rétablie.';
    }catch(e){msg.textContent='Erreur lors du rétablissement.'}
  };
  paint();
};
/* Ajouter la section Cartes mentales dans Gestion */
(()=>{
  const g=$('gestion');if(!g)return;
  const s=document.createElement('section');s.className='w st';
  s.innerHTML='<h2>Cartes mentales</h2><p style="margin:6px 0 14px">Modifie le titre central, ajoute ou supprime des branches et sous-branches, change les couleurs et le contenu. Les changements sont enregistrés dans <code>ajouts.json</code> sur GitHub.</p><div class="row"><button type="button" class="btn f" id="g-open-cm">Ouvrir l’éditeur de cartes mentales</button></div>';
  g.append(s);
  s.querySelector('#g-open-cm').onclick=()=>window.adelOuvrirEditeurCM();
})();
window.ADEL_COM_DEF={visible:false,titre:'Communauté',chapeau:'Actualité juridique, veille, cours de renforcement et opportunités (stages, emplois, concours, éditions physiques).',whatsappChaine:'',whatsappNum:'',posts:[]};
window.ADEL_COM=window.ADEL_COM||JSON.parse(JSON.stringify(window.ADEL_COM_DEF));
const COM_CATS=[
  ['cours','Cours de renforcement'],
  ['veille','Actualité juridique'],
  ['emploi','Opportunités (stages & emplois)'],
  ['concours','Concours'],
  ['edition','Éditions physiques']
];
const comCatLabel=k=>(COM_CATS.find(c=>c[0]===k)||['',k])[1];
window.adelSyncComNav=function(){
  const C=window.ADEL_COM||window.ADEL_COM_DEF;
  const show=!!C?.visible;
  const nav=document.querySelector('header nav');
  if(nav){
    const old=nav.querySelector('a[href="#communaute"]');
    if(show&&!old){
      const a=document.createElement('a');a.href='#communaute';a.textContent='Communauté';
      const ref=nav.querySelector('a[href="#apropos"]');
      if(ref)nav.insertBefore(a,ref);else nav.append(a);
      if(location.hash==='#communaute')a.setAttribute('aria-current','page');
    }else if(!show&&old){old.remove()}
  }
  const heroActs=document.querySelector('.hero .acts');
  if(heroActs){
    const hb=heroActs.querySelector('[data-hero-com]');
    if(show&&!hb){
      const a=document.createElement('a');a.className='btn';a.href='#communaute';a.dataset.heroCom='';a.textContent='Communauté';
      heroActs.append(a);
    }else if(!show&&hb){hb.remove()}
  }
  const hc=$('home-com');
  if(hc){
    hc.hidden=!show;
    if(show){
      const posts=(Array.isArray(C.posts)?C.posts:[]).slice(0,3);
      const waOk=C.whatsappChaine&&/^https?:\/\//i.test(C.whatsappChaine);
      const inner=hc.firstElementChild;
      inner.innerHTML=`<h2>${E(C.titre||'Communauté')}</h2><p style="margin:6px 0 18px;font-size:18px">${E(C.chapeau||'Actualité juridique, cours de renforcement et opportunités.')}</p>`
        +(waOk?`<div class="com-wa-card" style="margin-bottom:18px"><div><b>Chaîne WhatsApp ADeL</b><span>Alertes d’examens, cours de renforcement et veille juridique.</span></div><a class="com-wa-btn" href="${E(C.whatsappChaine)}" target="_blank" rel="noopener">Rejoindre</a></div>`:'')
        +(posts.length?`<div class="com-grid" style="margin-bottom:18px">${posts.map(p=>`<article class="com-card"><div class="com-meta"><span class="com-badge" data-cat="${E(p.cat||'veille')}">${E(comCatLabel(p.cat||'veille'))}</span>${p.date?`<span>${E(p.date)}</span>`:''}${p.prix?`<span class="com-price">${E(p.prix)}</span>`:''}</div><h3>${E(p.titre||'')}</h3></article>`).join('')}</div>`:'')
        +`<a class="btn f" href="#communaute">Ouvrir la page Communauté</a>`;
    }
  }
};
let comFiltre='tout';
window.adelDrawCom=function(){
  const C=window.ADEL_COM||window.ADEL_COM_DEF;
  const wrap=$('com-corps');if(!wrap)return;
  $('com-tit').textContent=C.titre||'Veille & Cours';
  $('com-chap').textContent=C.chapeau||'Cours de renforcement, veille juridique, stages, emplois et éditions physiques ADeL.';
  if(!C.visible&&!proprio){
    wrap.innerHTML='<div class="com-card" style="max-width:620px;margin:16px auto;text-align:center"><h3>Page en préparation</h3><p style="margin:0;color:var(--soft)">Cette section n’est pas encore ouverte au public. Reviens bientôt.</p><a class="btn f com-act" href="#accueil" style="align-self:center">Retour à l’accueil</a></div>';
    return;
  }
  const waNum=String(C.whatsappNum||'').replace(/\D/g,'');
  const waLink=txt=>waNum?`https://wa.me/${waNum}?text=${encodeURIComponent(txt)}`:'';
  let html='';
  if(!C.visible&&proprio){
    html+='<div class="com-draft">Mode brouillon. Cette page est masquée pour les étudiants. Active « Afficher publiquement sur le site » dans Gestion quand tu es prêt.</div>';
  }
  if(C.whatsappChaine&&/^https?:\/\//i.test(C.whatsappChaine)){
    html+=`<div class="com-wa-card"><div><b>Chaîne WhatsApp ADeL</b><span>Reçois les alertes d’examens, cours de renforcement et nouveautés juridiques directement sur ton téléphone.</span></div><a class="com-wa-btn" href="${E(C.whatsappChaine)}" target="_blank" rel="noopener">Rejoindre la chaîne</a></div>`;
  }
  const posts=Array.isArray(C.posts)?C.posts:[];
  const filtres=[['tout','Tout'],...COM_CATS.filter(([k])=>posts.some(p=>p.cat===k))];
  if(filtres.length>2){
    html+=`<div class="com-fils" role="group" aria-label="Filtrer par catégorie">${filtres.map(([k,l])=>`<button type="button" data-com-f="${k}" aria-pressed="${comFiltre===k}">${E(l)}</button>`).join('')}</div>`;
  }
  const list=posts.filter(p=>comFiltre==='tout'||p.cat===comFiltre);
  if(!list.length){
    html+='<p style="color:var(--soft)">Aucune publication pour le moment.</p>';
  }else{
    html+='<div class="com-grid">'+list.map(p=>{
      const hasUrl=p.lien&&/^https?:\/\//i.test(p.lien);
      const actionUrl=hasUrl?p.lien:(p.cat==='cours'||p.cat==='edition'?waLink(`Bonjour ADeL, je suis intéressé(e) par : ${p.titre}`):'');
      const actionLbl=p.btnLabel||(p.cat==='cours'?'Réserver sur WhatsApp':p.cat==='edition'?'Précommander sur WhatsApp':p.cat==='emploi'?'Voir l’offre':'En savoir plus');
      return `<article class="com-card">
        <div class="com-meta"><span class="com-badge" data-cat="${E(p.cat||'veille')}">${E(comCatLabel(p.cat||'veille'))}</span>${p.date?`<span>${E(p.date)}</span>`:''}${p.prix?`<span class="com-price">${E(p.prix)}</span>`:''}</div>
        <h3>${E(p.titre||'')}</h3>
        <div class="com-body">${window.adelFormatTexte?window.adelFormatTexte(p.texte||''):E(p.texte||'')}</div>
        ${actionUrl?`<a class="btn f com-act" href="${E(actionUrl)}" target="_blank" rel="noopener">${E(actionLbl)}</a>`:''}
      </article>`;
    }).join('')+'</div>';
  }
  wrap.innerHTML=html;
  wrap.querySelectorAll('[data-com-f]').forEach(b=>b.onclick=()=>{comFiltre=b.dataset.comF;window.adelDrawCom()});
};
window.adelOuvrirEditeurCom=function(){
  const C=JSON.parse(JSON.stringify(window.ADEL_COM||window.ADEL_COM_DEF));
  C.posts=Array.isArray(C.posts)?C.posts:[];
  const el=document.createElement('div');el.className='edi';
  el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Gérer Communauté" style="width:min(920px,96vw);max-height:92vh;overflow:auto;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0;font-size:22px">Page Communauté (brouillon / publication)</h2><button type="button" class="croix" data-x aria-label="Fermer">✕</button></div>
    <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;border:2px solid var(--line);border-radius:12px;margin:0;cursor:pointer;background:light-dark(#f8f7fc,#1e1a2c)">
      <input type="checkbox" id="cm-vis" ${C.visible?'checked':''} style="width:20px;height:20px">
      <span><b>Afficher publiquement sur le site</b><br><small style="color:var(--soft);font-weight:400">Décochée = la page reste masquée (invisible dans le menu mobile et PC).</small></span>
    </label>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px">
      <div><label for="com-ed-t" style="margin:0 0 4px">Titre de la page</label><input type="text" id="com-ed-t" value="${E(C.titre||'Veille & Cours')}"></div>
      <div><label for="com-ed-wa" style="margin:0 0 4px">Numéro WhatsApp / Wave (ex. 221771234567)</label><input type="text" id="com-ed-wa" value="${E(C.whatsappNum||'')}" placeholder="22177..."></div>
    </div>
    <div><label for="com-ed-ch" style="margin:0 0 4px">Lien de la chaîne WhatsApp ADeL</label><input type="text" id="com-ed-ch" value="${E(C.whatsappChaine||'')}" placeholder="https://whatsapp.com/channel/..."></div>
    <div><label for="com-ed-c" style="margin:0 0 4px">Sous-titre</label><input type="text" id="com-ed-c" value="${E(C.chapeau||'')}"></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px"><h3 style="margin:0;font-size:18px">Publications</h3><button type="button" class="btn" id="com-add-p" style="margin-left:auto;min-height:40px;padding:6px 14px">+ Nouvelle publication</button></div>
    <div id="com-posts" style="display:grid;gap:12px"></div>
    <p class="aide" id="com-msg" aria-live="polite" style="margin:0"></p>
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
      <button type="button" class="btn" id="com-prev">Prévisualiser la page</button>
      <span style="display:flex;gap:8px"><button type="button" class="btn" data-x>Fermer</button><button type="button" class="btn f" id="com-save">Enregistrer sur GitHub</button></span>
    </div>
  </div>`;
  document.body.append(el);
  const pWrap=el.querySelector('#com-posts'),msg=el.querySelector('#com-msg');
  const close=()=>el.remove();
  el.querySelectorAll('[data-x]').forEach(x=>x.onclick=close);
  el.onkeydown=ev=>{if(ev.key==='Escape')close()};
  const syncFromDOM=()=>{
    C.visible=el.querySelector('#cm-vis').checked;
    C.titre=el.querySelector('#com-ed-t').value.trim()||'Veille & Cours';
    C.chapeau=el.querySelector('#com-ed-c').value.trim();
    C.whatsappNum=el.querySelector('#com-ed-wa').value.trim();
    C.whatsappChaine=el.querySelector('#com-ed-ch').value.trim();
    pWrap.querySelectorAll('[data-pidx]').forEach(box=>{
      const i=+box.dataset.pidx,p=C.posts[i];if(!p)return;
      p.cat=box.querySelector('[data-f=cat]').value;
      p.titre=box.querySelector('[data-f=titre]').value;
      p.date=box.querySelector('[data-f=date]').value;
      p.prix=box.querySelector('[data-f=prix]').value;
      p.lien=box.querySelector('[data-f=lien]').value;
      p.btnLabel=box.querySelector('[data-f=btnLabel]').value;
      p.texte=box.querySelector('[data-f=texte]').value;
    });
  };
  const paint=()=>{
    pWrap.innerHTML=C.posts.map((p,i)=>`<fieldset data-pidx="${i}" style="border:1.5px solid var(--line);border-radius:14px;padding:12px;margin:0;background:light-dark(#faf9fd,#1e1a2c)">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px">
        <select data-f="cat" style="flex:1 1 180px;min-height:40px">${COM_CATS.map(([k,l])=>`<option value="${k}" ${p.cat===k?'selected':''}>${E(l)}</option>`).join('')}</select>
        <input type="text" data-f="date" value="${E(p.date||'')}" placeholder="Date (ex. 10 janv. 2027)" style="flex:1 1 150px">
        <input type="text" data-f="prix" value="${E(p.prix||'')}" placeholder="Prix (optionnel)" style="flex:0 1 120px">
        <button type="button" class="btn" data-pdel="${i}" style="min-height:40px;padding:4px 10px;color:#b42318">Supprimer</button>
      </div>
      <input type="text" data-f="titre" value="${E(p.titre||'')}" placeholder="Titre de l’annonce" style="margin-bottom:8px">
      <textarea data-f="texte" rows="3" placeholder="Description (gras **texte**, puces - item…)" style="width:100%;font:inherit;font-size:14.5px;padding:8px 10px;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);margin-bottom:8px">${E(p.texte||'')}</textarea>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:8px">
        <input type="text" data-f="lien" value="${E(p.lien||'')}" placeholder="Lien externe (optionnel, https://…)">
        <input type="text" data-f="btnLabel" value="${E(p.btnLabel||'')}" placeholder="Texte du bouton (optionnel)">
      </div>
    </fieldset>`).join('')||'<p style="color:var(--soft);margin:0">Aucune publication pour l’instant. Clique sur « + Nouvelle publication ».</p>';
    pWrap.querySelectorAll('textarea[data-f=texte]').forEach(ta=>window.adelBarreFormat?.(ta));
  };
  el.querySelector('#com-add-p').onclick=()=>{syncFromDOM();C.posts.unshift({id:'p-'+Date.now(),cat:'cours',titre:'',date:'',prix:'',texte:'',lien:'',btnLabel:''});paint()};
  pWrap.onclick=ev=>{const d=ev.target.closest('[data-pdel]');if(!d)return;syncFromDOM();if(confirm('Supprimer cette publication ?')){C.posts.splice(+d.dataset.pdel,1);paint()}};
  el.querySelector('#com-prev').onclick=()=>{syncFromDOM();window.ADEL_COM=JSON.parse(JSON.stringify(C));window.adelSyncComNav?.();close();location.hash='communaute'};
  el.querySelector('#com-save').onclick=async()=>{
    syncFromDOM();
    C.posts=C.posts.filter(p=>String(p.titre||'').trim()||String(p.texte||'').trim());
    msg.textContent='Enregistrement sur GitHub…';
    try{
      await enreg(j=>{j.communaute=C},'Page Communauté');
      msg.textContent=C.visible?'Enregistrée et PUBLIÉE sur le site !':'Enregistrée en brouillon (masquée du public).';
      bulle(C.visible?'Page Communauté publiée.':'Brouillon enregistré.');
    }catch(e){msg.textContent='Erreur : vérifie ta connexion et ta clé GitHub.'}
  };
  paint();
};
(()=>{
  const g=$('gestion');if(!g)return;
  const s=document.createElement('section');s.className='w st';
  s.innerHTML='<h2>Page Communauté (masquable)</h2><p style="margin:6px 0 14px">Publie des cours de renforcement, ta chaîne WhatsApp, des offres de stage/emploi, de la veille juridique ou des précommandes. La page reste <b>masquée par défaut</b> tant que tu ne coches pas « Afficher publiquement ».</p><div class="row"><button type="button" class="btn f" id="g-open-com">Configurer / publier Communauté</button></div>';
  g.append(s);
  s.querySelector('#g-open-com').onclick=()=>window.adelOuvrirEditeurCom();
})();
window.ADEL_BLOCS=window.ADEL_BLOCS||[];
window.adelApplBlocs=function(){
  document.querySelectorAll('[data-adel-custom-block]').forEach(n=>n.remove());
  (window.ADEL_BLOCS||[]).forEach(b=>{
    let host;
    if(b.page){
      const cur=location.hash||'#accueil';
      const matchExact=cur===b.page;
      const matchSub=!b.page.includes('-')&&cur.startsWith(b.page+'-');
      if(!matchExact&&!matchSub)return;
      host=document.querySelector('.v:not([hidden])');
    }else host=document.querySelector(b.target||'#ncorps');
    if(!host)return;
    const tag=b.tag==='h3'?'h3':b.tag==='blockquote'?'blockquote':'div';
    const el=document.createElement(tag);
    el.dataset.adelCustomBlock=b.key||'blk';
    if(b.page)el.className='w';
    el.style.cssText='margin-block:18px;overflow-wrap:anywhere;line-height:1.55'+(tag==='blockquote'?';border-left:5px solid currentColor;padding:10px 14px;background:light-dark(#f8f6ff,#201c2e);border-radius:0 10px 10px 0':'');
    el.innerHTML=tag==='h3'?E(b.text||''):(window.adelFormatTexte?window.adelFormatTexte(b.text||''):E(b.text||''));
    if(b.pos==='debut'){const t=host.querySelector(':scope>.top');t?t.after(el):host.prepend(el)}else host.appendChild(el);
  });
};
window.ADEL_MASQUES=window.ADEL_MASQUES||[];
window.adelApplMasques=function(){
  document.querySelectorAll('[data-adel-masked]').forEach(el=>{el.removeAttribute('data-adel-masked');el.style.display=''});
  const L=window.ADEL_MASQUES||[];if(!L.length)return;
  const w=document.createTreeWalker(document.body,4),nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  for(const n of nodes){
    if(n.parentElement?.closest('script,style,textarea,input,select,#gestion,.outil,.edi'))continue;
    const txt=norm(n.data),orig=norm(n._o||n.parentElement?.closest?.('[data-adel-orig]')?.dataset?.adelOrig||'');
    if(!txt&&!orig)continue;
    if(L.some(k=>k&&(txt===k||orig===k||(k.length>=36&&(txt.startsWith(k)||orig.startsWith(k)))))){
      const target=n.parentElement?.closest('p,li,h1,h2,h3,h4,blockquote,article,section,figure')||n.parentElement;
      if(target&&!target.closest('#gestion,.outil,.edi')){target.dataset.adelMasked='1';target.style.display='none'}
    }
  }
};

/* ADeL : favoris, progression, à revoir, minuteur */
S.fav||={};S.rev||={};
let tic=null,ticId='';
const arret=()=>{clearInterval(tic);tic=null;ticId=''};
const cleC=i=>m+'|c|'+clq({q:D[m].cartes[i][1]}),cleQ=x=>m+'|q|'+clq(x);
const note=(k,o)=>{if(o)S.rev[k]={...o,m,h:'#'+m+'-'+(o.t==='q'?'quiz':'cartes')};else delete S.rev[k];save()};
const fmtMin=s=>{if(s>=60){const m=Math.floor(s/60),r=s%60;return m+' min'+(r?' '+r:'')}return s+' s'};
function minuteur(id,fin){const c=$('corps').querySelector('.fc');if(!c)return;
 const on=!!S.min;
 const icoMin=on
  ?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  :'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l2 1.3"/><path d="M4 20 20 4" stroke="#db1420" stroke-width="2.5"/></svg>';
 const pill=`<div class="q-min${on?'':' is-off'}" title="Minuteur">${icoMin}${on?`<b data-reste aria-live="off">${fmtMin(S.min)}</b>`:''}<select data-min aria-label="Minuteur">${[0,5,10,15,30,60,120].map(n=>`<option value="${n}" ${(S.min||0)===n?'selected':''}>${n?fmtMin(n):'Désactivé'}</option>`).join('')}</select></div>`;
 const tools=c.querySelector('.fc-tools'),top=c.querySelector('.q-top');
 if(tools)tools.insertAdjacentHTML('beforeend',pill);
 else if(top)top.insertAdjacentHTML('beforeend',pill);
 else c.insertAdjacentHTML('afterbegin',`<div style="display:flex;justify-content:flex-end;margin-bottom:10px">${pill}</div>`);
 c.querySelector('[data-min]').onchange=e=>{S.min=+e.target.value;save();arret();tab==='quiz'?drawQz():drawFc()};
 if(!id||!S.min){arret();return}
 if(id!==ticId){arret();ticId=id;let fini=Date.now()+S.min*1000;
  tic=setInterval(()=>{if($('matiere').hidden||!['quiz','cartes'].includes(tab))return arret();if(document.hidden||document.querySelector('.edi')){fini+=250;return}
   const r=Math.max(0,Math.ceil((fini-Date.now())/1000)),z=$('corps').querySelector('[data-reste]');if(z){z.textContent=fmtMin(r);z.classList.toggle('urgent',r<=5)}if(r<=0){clearInterval(tic);fin()}},250)}}
const dq0=drawQz;drawQz=function(){dq0();if(!qz||qz.i>=qz.l.length){arret();return}const x=qz.l[qz.i],k=cleQ(x);
 if(qz.c!=null){arret();if(x.o[qz.c]===x.r)note(k);else note(k,{t:'q',q:x.q,r:x.r})}
 minuteur(qz.c==null?k:'',()=>{qz.c=-1;S.q[clq(x)]=0;qz.ko.push(x);drawQz()});
 ranger(k,'q')};
const df0=drawFc;drawFc=function(){df0();if(fc.i>=fc.l.length){arret();return}const i=fc.l[fc.i],k=cleC(i);
 minuteur(fc.b?'':k,()=>{fc.b=true;drawFc()});if(fc.b)arret();
 ranger(k,'c')};
const ico=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={prev:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',oui:'<path d="M5 12l5 5 9-10"/>',non:'<path d="M4 12a8 8 0 1 0 3-6M4 4v4h4"/>',marque:'<path d="M6 3h12v18l-6-4-6 4z"/>',fav:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z"/>',coupe:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/>'};
const marque=k=>ico(I.marque)+`<span>${S.rev[k]?'Marquée':'À revoir'}</span>`;
const bouton=(k,t)=>`<button type="button" class="btn ${t==='q'?'btn-rev':(S.rev[k]?'f':'')}" data-x="rev" data-t="${t}" aria-pressed="${!!S.rev[k]}">${marque(k)}</button>`;
/* une seule ligne de commandes sous la carte ou la question */
const ranger=(k,t)=>{const c=$('corps').querySelector('.fc');if(!c)return;
 if(t==='q'){const qa=c.querySelector('.q-acts');if(qa){qa.querySelector('[data-x=rev]')?.remove();qa.insertAdjacentHTML('afterbegin',bouton(k,'q'));const nx=qa.querySelector('.btn-next');if(nx&&nx.dataset.a==='qn')nx.innerHTML=`<span>${nx.textContent}</span>`+ico(I.next)}return}
 let r=c.querySelector(':scope>.row');if(!r){r=document.createElement('div');r.className='row';c.append(r)}
 for(const b of r.querySelectorAll('[data-a]'))if(I[b.dataset.a])b.innerHTML=ico(I[b.dataset.a])+`<span>${b.textContent}</span>`;
 const n=r.children.length;if(!(t==='c'&&fc.b))r.insertAdjacentHTML('beforeend',bouton(k,t));if(t==='c'&&n===2&&!fc.b)r.insertBefore(r.lastElementChild,r.children[1])};
document.addEventListener('click',e=>{if(document.body.classList.contains('edite'))return;
 const a=e.target.closest('#corps [data-a]')?.dataset.a;
 if((a==='oui'||a==='non')&&fc){const i=fc.l[fc.i],c=D[m].cartes[i];note(cleC(i),a==='non'?{t:'c',q:c[1],r:c[2]}:null)}
 const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
 if(x==='rev'){const q=b.dataset.t==='q',o=q?qz.l[qz.i]:D[m].cartes[fc.l[fc.i]],k=q?cleQ(o):cleC(fc.l[fc.i]);note(k,S.rev[k]?null:q?{t:'q',q:o.q,r:o.r}:{t:'c',q:o[1],r:o[2]});b.innerHTML=marque(k);if(!q)b.classList.toggle('f',!!S.rev[k]);b.setAttribute('aria-pressed',!!S.rev[k]);barre()}
 if(x==='fav'){const h=location.hash;if(S.fav[h])delete S.fav[h];else S.fav[h]=cible()?.[1]||h;save();barre();bulle(S.fav[h]?'Ajouté aux favoris':'Retiré des favoris')}
 if(x==='espace')espace();
 if(x==='item'){e.preventDefault();e.stopPropagation();const k=b.dataset.k,on=!S.fav[k];if(on)S.fav[k]=ITEMS[k];else delete S.fav[k];save();b.setAttribute('aria-pressed',on);b.title=on?'Retirer des favoris':'Ajouter aux favoris';b.setAttribute('aria-label',b.title);bulle(on?'Ajouté aux favoris':'Retiré des favoris')}
 if(x==='ok'){delete S.rev[b.dataset.k];save();b.closest('li').remove();barre()}
 if(x==='non'||b.closest('[data-espace] a'))b.closest('.edi')?.remove()},true);
/* ce que le bouton favori enregistre : [libellé du bouton, nom dans la liste] ; rien sur les pages de menus */
function cible(){const h=location.hash,v=document.querySelector('.v:not([hidden])');if(!v)return null;const t=x=>x?.textContent.trim()||'';
 if(/^#article-/.test(h))return['cet article',[t($('btx')),t($('ares')?.querySelector('h1'))||h.split('-').pop()].filter(Boolean).join(', ')];
 if(/^#lire-/.test(h))return['ce texte',[t($('btx')),t($('acorps')?.querySelector('h1'))].filter(Boolean).join(', ')];
 if(/^#doc-/.test(h))return['ce document',t($('dt'))];
 return null}
function barre(){document.querySelector('[data-barre]')?.remove();const v=document.querySelector('.v:not([hidden])');if(!v||v.id==='gestion')return;
 const h=location.hash;
 document.querySelectorAll('.coeur:not(.petit)').forEach(x=>x.remove());const t1=v.querySelector('.top h1')||v.querySelector('h1');
 if(cible()&&t1){const on=!!S.fav[h],lib=on?'Retirer des favoris':'Ajouter aux favoris';t1.style.display='inline-block';t1.style.maxWidth='calc(100% - 56px)';t1.style.verticalAlign='middle';t1.insertAdjacentHTML('afterend',`<button type="button" class="coeur" data-x="fav" aria-pressed="${on}" aria-label="${lib}" title="${lib}">${ico('<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>')}</button>`)}
 window.adelOuvrirRevisions=o=>espace(o||'revoir');
 window.adelNbRevoir=()=>Object.keys(S.rev||{}).length;
 window.adelNbFav=()=>Object.keys(S.fav||{}).length;}
function bulle(t,ms=3200){document.querySelector('.bulle')?.remove();const d=document.createElement('div');d.className='bulle';d.setAttribute('role','status');d.setAttribute('aria-live','polite');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),ms)}
/* Pont sécurisé entre l'interface Paramètres (app-2.js) et les préférences internes. */
window.adelPreferences={get(){return {son:S.son!==false,vib:S.vib!==false}},set(k,v){if(k!=='son'&&k!=='vib')return false;S[k]=!!v;save();return true}};
window.adelToast=(message)=>bulle(message);
function espace(onglet='classement'){const el=document.createElement('div');el.className='edi';
 const avIco=`<svg class="coupe-c" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" fill="currentColor" fill-opacity=".18"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>`;
 el.innerHTML=`<div class="cl-dlg" role="dialog" aria-modal="true" aria-label="Mon espace" data-espace style="max-height:85vh;overflow:auto"><button type="button" class="croix" data-x="non" aria-label="Fermer">✕</button><h2 class="cl-titre">${avIco}<span>Mon espace</span></h2><div class="onglets"></div><div data-z></div></div>`;
 const dlg=el.querySelector('.cl-dlg'),Z=el.querySelector('[data-z]');let rang=0,vu=false,favType='tout';const typeFav=(k,t)=>typeof t==='string'?'article':k.includes('|f|')?'fiche':k.includes('|q|')?'quiz':k.includes('|c|')?'carte':k.includes('|cas')?'cas':k.includes('|carte|')?'cm':'autre';
 const voirClassement=()=>{const NIV=['L1','L2','L3 / Master'];
  Z.innerHTML=`<p class="cl-accroche"><b>1 question réussie = 1 point</b> dans ton niveau. Remise à zéro chaque 1<sup>er</sup> du mois : <b>le meilleur juriste est mis à l’honneur</b> !</p><div data-c></div><label>Niveau <select data-n>${NIV.map(n=>`<option ${MAT[m]&&nivDe(m)===n?'selected':''}>${n}</option>`).join('')}</select></label><div data-l></div>${S.cl?'<div class="row"><button type="button" data-s>Supprimer ma participation</button></div>':`<label for="cl-p">Ton pseudonyme (pas ton vrai nom)</label><input type="text" id="cl-p" maxlength="20" placeholder="Ex. Maître_Diop, CodeCivil221…"><p class="aide">En participant, ton pseudonyme, le niveau et les codes des questions réussies sont enregistrés en ligne et ton pseudonyme est visible de tous. Tu pourras tout supprimer ici.</p><div class="row"><button class="btn f" data-ok>Entrer dans le classement</button></div>`}<p class="aide" data-m aria-live="polite"></p>`;
  const $$=s=>Z.querySelector(s),dire=t=>{const x=$$('[data-m]');if(x)x.textContent=t};
  const liste=async()=>{const zl=$$('[data-l]');if(!zl)return;zl.innerHTML='<p>Chargement…</p>';try{await envoyer();const r=await api({action:'liste',niveau:$$('[data-n]').value});if(!Z.isConnected)return;if(r.champion){$$('[data-c]').innerHTML=`<div class="cl-champ">${coupeCol}<div class="cl-champ-txt"><span class="cl-champ-lbl">Meilleur juriste du mois dernier</span><span class="cl-champ-nom">${E(r.champion.pseudo)} · ${+r.champion.points} point${+r.champion.points>1?'s':''}</span></div></div>`;lancePaillettes(dlg)}else{$$('[data-c]').innerHTML=''}
   const L=r.liste||[];let pod='';if(L.length>=2){const ordre=[1,0,2].filter(i=>L[i]);pod=`<div class="cl-podium">${ordre.map(i=>`<div class="cl-pod p${i+1} ${L[i].pseudo===S.cl?.pseudo?'moi':''}">${medailleSvg(i)}${avatar(L[i].pseudo)}<span class="cl-pod-nom">${E(L[i].pseudo)}${L[i].pseudo===S.cl?.pseudo?' (toi)':''}</span><span class="cl-pod-pts">${+L[i].points} pt${+L[i].points>1?'s':''}</span></div>`).join('')}</div>`}
   zl.innerHTML=L.length?`${pod}<table class="rang"><thead><tr><th>Rang</th><th>Étudiant</th><th>Points</th></tr></thead><tbody>${L.map((z,i)=>`<tr class="${z.pseudo===S.cl?.pseudo?'moi':''}"><td>${i<3?medailleSvg(i):i+1}</td><td>${avatar(z.pseudo)}<span>${E(z.pseudo)}${z.pseudo===S.cl?.pseudo?' (toi)':''}</span></td><td>${+z.points}</td></tr>`).join('')}</tbody></table>`:'<p>Personne pour le moment. Sois le premier.</p>'}catch(e){if(zl)zl.innerHTML='';dire(navigator.onLine?e.message:'Connecte-toi à Internet pour voir le classement.')}};
  $$('[data-n]').onchange=liste;
  if(!S.cl)$$('[data-ok]').onclick=async()=>{const id=S.cl?.id||crypto.randomUUID(),pseudo=$$('#cl-p').value.trim();try{await api({action:'inscrire',id,pseudo});S.cl={id,pseudo};save();voir('classement')}catch(e){dire(e.message)}};
  if(S.cl)$$('[data-s]').onclick=async()=>{if(!confirm('Supprimer ta participation et tes points ?'))return;try{await api({action:'supprimer',id:S.cl.id});delete S.cl;delete S.file;save();voir('classement')}catch(e){dire(e.message)}};
  liste()};
 const voir=o=>{onglet=o;const R=Object.entries(S.rev),F=Object.entries(S.fav);
  const tabIc={
   classement:coupeCol,
   revoir:ico('<path d="M6 3h12v18l-6-4-6 4z"/>'),
   fav:ico('<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>'),
   prog:ico('<path d="M3 17l6-6 4 4 7-8"/><path d="M14 7h6v6"/>')
  };
  el.querySelector('.onglets').innerHTML=[['classement','Classement'],['revoir',`À revoir (${R.length})`],['fav','Favoris'],['prog','Progression']].map(([k,t])=>`<button type="button" data-o="${k}" aria-pressed="${o===k||o==='serie'&&k==='revoir'}">${tabIc[k]}<span>${t}</span></button>`).join('');
  if(o==='classement'){voirClassement();return}
  if(o==='serie'){if(!R.length){o='revoir'}else{const[k,z]=R[rang%R.length];Z.innerHTML=`<p><small>${E(D[z.m]?.titre||'')}, ${rang%R.length+1} sur ${R.length}</small></p><p><b>${z.q}</b></p>${vu?`<p><mark>${z.r}</mark></p><div class="row"><button type="button" data-o="encore">Encore à revoir</button><button type="button" class="btn f" data-o="acquis" data-k="${E(k)}">C’est acquis</button></div>`:'<div class="row"><button type="button" class="btn f" data-o="rep">Voir la réponse</button></div>'}`;return}}
  if(o==='revoir')Z.innerHTML=R.length?`<p><button type="button" class="btn f" data-o="serie">Revoir maintenant</button></p><ul class="liste">${R.map(([k,z])=>`<li><a href="${E(z.h)}">${z.q}</a></li>`).join('')}</ul>`:'<p>Rien à revoir pour le moment. Tes erreurs au quiz arriveront ici.</p>';
  if(o==='fav'){if(!F.length){Z.innerHTML='<p>Touche le cœur d’une fiche, d’une carte ou d’une question pour la retrouver ici.</p>';return}const cats=[['tout','Tout'],['fiche','Fiches'],['quiz','Quiz'],['carte','Flashcards'],['cas','Cas pratiques'],['article','Articles & docs'],['cm','Carte mentale']];const cnt={tout:F.length};F.forEach(([x,t])=>{const ty=typeFav(x,t);cnt[ty]=(cnt[ty]||0)+1});if(favType!=='tout'&&!cnt[favType])favType='tout';const vis=favType==='tout'?F:F.filter(([x,t])=>typeFav(x,t)===favType);const filtres=cats.filter(([k])=>k==='tout'||cnt[k]).map(([k,l])=>`<button type="button" data-ft="${k}" aria-pressed="${favType===k}">${l} (${cnt[k]||0})</button>`).join('');Z.innerHTML=`<div class="fav-filtres" role="group" aria-label="Filtrer les favoris">${filtres}</div>`+`<ul class="liste">${vis.map(([x,t])=>typeof t==='string'?`<li><a href="${E(x)}">${E(t)}</a> <button type="button" data-o="oter" data-k="${E(x)}">Retirer</button></li>`:`<li style="display:block"><details><summary>${E(t.t)}</summary>${t.q?`<p><b>${t.q}</b></p>`:''}<div>${t.r||''}</div></details><a href="${E(t.h)}">Ouvrir</a> <button type="button" data-o="oter" data-k="${E(x)}">Retirer</button></li>`).join('')}</ul>`;}
  if(o==='prog'){const P=Object.keys(D).filter(k=>D[k]?.cartes&&D[k]?.quiz).map(k=>{const cs=D[k].cartes.filter((c,i)=>S.su[k+i]===1).length,qs=D[k].quiz.filter(q=>S.q[clq({q:q[0]},k)]===1).length,c=D[k].cartes.length,q=D[k].quiz.length;return{t:D[k].titre,cs,qs,c,q,p:c+q?Math.round((cs+qs)*100/(c+q)):0}}).filter(z=>z.cs+z.qs);
   Z.innerHTML=(P.map(z=>`<div class="prog-card"><div class="prog-hd"><b>${E(z.t)}</b><span>${z.p} %</span></div><div class="pr"><i style="width:${z.p}%"></i></div><small>${z.cs}/${z.c} cartes sues · ${z.qs}/${z.q} questions réussies</small></div>`).join('')||'<p style="color:var(--soft)">Fais un quiz ou des flashcards pour voir ta progression.</p>')+'<p class="prog-hl" data-hl></p>';
   synchro(r=>{const z=Z.querySelector('[data-hl]');if(z)z.textContent=`Documents disponibles hors connexion : ${r.ok} sur ${r.total}`})}};
 el.addEventListener('click',e=>{if(e.target===el){el.remove();return}if(e.target.closest('a')){setTimeout(()=>el.remove());return}const ft=e.target.closest('[data-ft]');if(ft){favType=ft.dataset.ft;voir('fav');return}const b=e.target.closest('[data-o]');if(!b)return;const o=b.dataset.o;
  if(o==='serie'){rang=0;vu=false;voir('serie')}else if(o==='rep'){vu=true;voir('serie')}else if(o==='encore'){rang++;vu=false;voir('serie')}else if(o==='oter'){delete S.fav[b.dataset.k];save();voir('fav')}else if(o==='acquis'){delete S.rev[b.dataset.k];save();vu=false;barre();voir('serie')}else voir(o)});
 el.onkeydown=e=>{if(e.key==='Escape')el.remove()};document.body.append(el);voir(onglet);el.querySelector('.croix').focus()}
/* un cœur par élément : fiche, carte, question, cas pratique, carte mentale (entière ou par partie) */
const ITEMS={},C='<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>';
const coeur=(k,o)=>{ITEMS[k]=o;const on=!!S.fav[k],l=on?'Retirer des favoris':'Ajouter aux favoris';return `<button type="button" class="coeur petit" data-x="item" data-k="${E(k)}" aria-pressed="${on}" aria-label="${l}" title="${l}">${ico(C)}</button>`};
const nom=s=>D[m].titre+' : '+s,brut1=s=>{const d=document.createElement('div');d.innerHTML=s;return d.textContent};
const dr0=draw;draw=function(){dr0();if(tab==='fiches')document.querySelectorAll('#corps>details.fiche').forEach(x=>{const i=[...$('corps').children].indexOf(x),f=D[m].fiches[i],inn=x.querySelector('.in');if(!f||!inn)return;inn.insertAdjacentHTML('afterbegin',`<div class="fav-fiche"><small>Mettre cette fiche en favori</small>${coeur(m+'|f|'+i,{t:nom('fiche « '+brut1(f.t)+' »'),h:'#'+m+'-fiches-'+(i+1),r:f.f?.idee||''})}</div>`);const blocs=f.f?.blocs||[];inn.querySelectorAll(':scope>div>h3').forEach((h3,j)=>{const b=blocs[j];if(!b)return;const w=document.createElement('div');w.className='fav-hd';h3.parentNode.insertBefore(w,h3);w.append(h3);w.insertAdjacentHTML('beforeend',coeur(m+'|f|'+i+'|b|'+j,{t:nom('fiche « '+brut1(f.t)+' » : '+brut1(b[0])),h:'#'+m+'-fiches-'+(i+1),r:'<ul>'+b[1].map(l=>'<li>'+l+'</li>').join('')+'</ul>'}))})})};
const dqf=drawQz;drawQz=function(){dqf();if(!qz||qz.i>=qz.l.length)return;const x=qz.l[qz.i];const qc=$('corps').querySelector('.q-card');if(qc){qc.querySelector('.coin-abs')?.remove();qc.insertAdjacentHTML('afterbegin','<div class="coin-abs">'+coeur(cleQ(x),{t:nom('question de quiz'),h:'#'+m+'-quiz',q:x.q,r:x.r})+'</div>')}};
const dff=drawFc;drawFc=function(){dff();const c=$('corps').querySelector('.fc .card');if(!c)return;const i=fc.l[fc.i],z=D[m].cartes[i];let w=c.parentElement;if(!w.classList.contains('fc-wrap')){w=document.createElement('div');w.className='fc-wrap';c.replaceWith(w);w.append(c)}w.querySelector('.coin-abs')?.remove();w.insertAdjacentHTML('beforeend','<div class="coin-abs">'+coeur(cleC(i),{t:nom('flashcard'),h:'#'+m+'-cartes',q:z[1],r:z[2]})+'</div>')};
const dcf=drawCas;drawCas=function(){dcf();const c=casC(),kk=m+'|cas'+(casI?'|'+casI:'');if(!c)return;const h2=$('corps').querySelector('h2');if(h2){const w=document.createElement('div');w.className='fav-hd';w.style.marginBottom='18px';h2.style.marginBottom='0';h2.parentNode.insertBefore(w,h2);w.append(h2);w.insertAdjacentHTML('beforeend',coeur(kk,{t:nom('cas pratique « '+brut1(c.titre)+' »'),h:'#'+m+'-cas',q:c.question,r:''}))}$('corps').querySelectorAll('.st').forEach((st,j)=>{const e=c.etapes?.[j],h3=st.querySelector('h3');if(!e||!h3)return;const w=document.createElement('div');w.className='fav-hd';h3.parentNode.insertBefore(w,h3);w.append(h3);w.insertAdjacentHTML('beforeend',coeur(kk+'|e|'+j,{t:nom('cas pratique : '+brut1(e[0])),h:'#'+m+'-cas',q:c.question,r:e[1]}))})};
const cmf=carteM;carteM=function(R){cmf(R);const li=(k,t,r)=>`<li><span>${t}</span>${coeur(m+'|carte|'+k,{t:nom('carte mentale, '+brut1(t)),h:'#'+m+'-carte',r})}</li>`,ul=L=>'<ul>'+L.map(f=>'<li>'+f+'</li>').join('')+'</ul>';
 $('corps').insertAdjacentHTML('beforeend',`<details class="parts"><summary>Mettre en favori</summary><ul class="liste">${li('tout','Toute la carte','')}${R[1].map((b,i)=>li(i,b[0],ul(b[1].map(s=>s[0])))+b[1].map((s,j)=>li(i+'.'+j,'↳ '+s[0],ul(s[1]))).join('')).join('')}</ul></details>`)};
const rt0=route;route=function(f){arret();rt0(f);barre()};
/* classement mensuel, pseudonyme sans compte */
const nivDe=k=>{const l=MAT[k]?.[1]||(k==='intro'?'l1':'l2');return l==='l1'?'L1':l==='l2'?'L2':'L3 / Master'};
const api=async o=>{const r=await fetch('api/classement',{method:'POST',body:JSON.stringify(o)}).catch(()=>{throw new Error('Le classement ne répond pas. Vérifie ta connexion, puis réessaie.')}),j=await r.json().catch(()=>({erreur:`Classement non activé : le dossier functions n’est pas déployé (code ${r.status}).`}));if(!r.ok||j.erreur)throw new Error(j.erreur||'Indisponible.');return j};
let envoi=false;
const envoyer=async()=>{if(envoi||!S.cl||!S.file?.length||!navigator.onLine)return;envoi=true;const L=S.file.slice(0,100);try{await api({action:'points',id:S.cl.id,q:L.map(k=>({q:k,n:nivDe(k.split('|')[0])}))});S.file=S.file.filter(x=>!L.includes(x));save()}catch(err){console.warn('ADeL',err)}envoi=false};
addEventListener('online',envoyer);
const dqc=drawQz;drawQz=function(){dqc();if(!S.cl||!qz||qz.i>=qz.l.length||qz.c==null)return;const x=qz.l[qz.i];if(x.o[qz.c]===x.r){const k=cleQ(x);S.file||=[];if(!S.file.includes(k)){S.file.push(k);save()}envoyer()}};
const coupeCol=`<svg class="coupe-c" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FFD23F" stroke="#9A5B00" stroke-width="1.6" stroke-linejoin="round" d="M7 3h10v6a5 5 0 0 1-10 0V3z"/><path fill="none" stroke="#9A5B00" stroke-width="1.6" stroke-linecap="round" d="M7 5H4.2a2.5 2.5 0 0 0 2.8 4.2M17 5h2.8A2.5 2.5 0 0 1 17 9.2"/><path fill="#F5A623" stroke="#9A5B00" stroke-width="1.5" d="M10.5 14h3v4h-3z"/><path fill="#FFD23F" stroke="#9A5B00" stroke-width="1.5" stroke-linejoin="round" d="M7.5 18h9l1 3h-11z"/><path fill="#FFF8D6" d="M9 5h2.2v4.2A3 3 0 0 1 9 7.8z" opacity=".8"/></svg>`;
const medailleSvg=rang=>{const p=[['#FFD23F','#B26B00','#DB1420','1'],['#E2E6EC','#6F7785','#1F4FD0','2'],['#E8A26A','#8C481B','#0A7049','3']][rang];if(!p)return String(rang+1);return `<span class="medaille" aria-label="${rang+1}${rang?'e':'er'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h3l1 6-2 1L7 3zM16 2h-3l-1 6 2 1 3-6z" fill="${p[2]}"/><circle cx="12" cy="14" r="7.2" fill="${p[0]}" stroke="${p[1]}" stroke-width="1.6"/><text x="12" y="17.2" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="9.5" fill="${p[1]}">${p[3]}</text></svg></span>`};
const lancePaillettes=zone=>{if(!zone||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const box=document.createElement('div');box.className='cl-confettis';const cols=['#FFD23F','#DB1420','#1F4FD0','#0A7049','#FF7A00','#C21874','#FFE89E'];for(let i=0;i<26;i++){const s=document.createElement('span');s.className='cl-paillette';s.style.left=(Math.random()*98)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=(Math.random()*0.9).toFixed(2)+'s';s.style.animationDuration=(1.8+Math.random()*1.1).toFixed(2)+'s';if(i%3===0)s.style.borderRadius='50%';box.append(s)}zone.append(box);setTimeout(()=>box.remove(),3200)};
const avatar=p=>{let n=0;for(const c of p)n=(n*31+c.charCodeAt(0))%360;return `<i class="av-j" style="background:hsl(${n} 60% 35%)">${E([...p][0].toUpperCase())}</i>`};
function classement(){espace('classement')}
/* === Dernière mise à jour affichée dans Paramètres (changer version pour rallumer le point rouge) === */
const ADEL_MAJ={version:'2026-12-29-avis',texte:'Nouveau : tu peux maintenant noter ADeL et laisser ton avis directement sur le site. Tes retours nous aident à l’améliorer.'};
window.ADEL_MAJ=ADEL_MAJ;
const moisActuel=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const majBadges=()=>{
  const hdr=$('cl-hdr'),th=$('th'),nbRev=Object.keys(S.rev||{}).length;
  const now=Date.now(),mois=moisActuel(),SEM=7*864e5;
  let espTs=0,espMois='',vuPm=false,majVue='';
  try{
    espTs=+(localStorage.getItem('adel-espace-ts')||0);
    espMois=localStorage.getItem('adel-espace-mois')||'';
    vuPm=!!localStorage.getItem('adel-pm-vu');
    majVue=localStorage.getItem('adel-maj-vue')||'';
  }catch(err){console.warn('ADeL',err)}
  const rappelEsp=!espTs||(now-espTs>SEM)||espMois!==mois;
  const nouvMaj=ADEL_MAJ?.version&&majVue!==ADEL_MAJ.version;
  if(hdr){
    hdr.querySelector('.adel-dot')?.remove();
    if(nbRev>0)hdr.insertAdjacentHTML('beforeend',`<span class="adel-dot num" aria-hidden="true">${nbRev>9?'9+':nbRev}</span>`);
    else if(rappelEsp)hdr.insertAdjacentHTML('beforeend','<span class="adel-dot" aria-hidden="true"></span>');
  }
  if(th){
    th.querySelector('.adel-dot')?.remove();
    if(!vuPm||nouvMaj)th.insertAdjacentHTML('beforeend','<span class="adel-dot" aria-hidden="true"></span>');
  }
};
const marquerEspaceVu=()=>{try{const now=String(Date.now()),mois=moisActuel();localStorage.setItem('adel-espace-ts',now);localStorage.setItem('adel-espace-mois',mois);localStorage.setItem('adel-espace-tip-ts',now);localStorage.setItem('adel-espace-tip-mois',mois)}catch(err){console.warn('ADeL',err)}};
window.adelMajBadges=majBadges;
const brBadge=barre;barre=function(){brBadge();majBadges()};
const clHdr=$('cl-hdr');if(clHdr)clHdr.onclick=()=>{marquerEspaceVu();document.querySelector('.esp-tip')?.remove();majBadges();espace('classement')};
setTimeout(()=>{
  const now=Date.now(),mois=moisActuel(),DEUX_SEM=14*864e5;
  let lastVisit=0,tipTs=0,tipMois='';
  try{
    lastVisit=+(localStorage.getItem('adel-last-visit')||0);
    tipTs=+(localStorage.getItem('adel-espace-tip-ts')||0);
    tipMois=localStorage.getItem('adel-espace-tip-mois')||'';
    localStorage.setItem('adel-last-visit',String(now));
  }catch(err){console.warn('ADeL',err)}
  majBadges();
  const retourLong=lastVisit&&(now-lastVisit>DEUX_SEM);
  const doitAfficher=!tipTs||retourLong||tipMois!==mois;
  if(!doitAfficher||document.querySelector('.edi,.pwa-ban'))return;
  const estNouvMois=tipTs&&tipMois!==mois&&!retourLong;
  const titreTip=estNouvMois?'Nouveau mois : le classement repart à zéro !':(retourLong?'Content de te revoir sur ADeL !':'Découvre Mon espace');
  const texteTip=estNouvMois?'Remets-toi dans la course dans Mon espace et vise la 1re place.':'Retrouve le classement du mois, tes erreurs à revoir, tes favoris et ta progression.';
  const tip=document.createElement('div');tip.className='esp-tip';tip.setAttribute('role','status');
  tip.innerHTML=`<span class="esp-tip-ico" aria-hidden="true">${coupeCol}</span><div class="esp-tip-txt"><b>${titreTip}</b>${texteTip}</div><button type="button" class="esp-go">Voir</button><button type="button" class="esp-x" aria-label="Fermer">×</button>`;
  const fermer=()=>{try{localStorage.setItem('adel-espace-tip-ts',String(Date.now()));localStorage.setItem('adel-espace-tip-mois',mois)}catch(err){console.warn('ADeL',err)}tip.remove()};
  tip.querySelector('.esp-x').onclick=fermer;
  tip.querySelector('.esp-go').onclick=()=>{fermer();marquerEspaceVu();majBadges();espace('classement')};
  document.body.append(tip);
},1400);
const pdfIco=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6m-3 3 3 3 3-3"/></svg>`;
function logoPNG(){return new Promise(ok=>{try{const s=document.querySelector('header svg[role=img]').cloneNode(true);s.setAttribute('width','1282');s.setAttribute('height','728');s.removeAttribute('class');
  const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=1282;c.height=728;c.getContext('2d').drawImage(i,0,0,1282,728);ok(c.toDataURL('image/png'))};i.onerror=()=>ok(null);
  i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(s))}catch(e){ok(null)}})}
function exporterFichesPDF(matKey,idx){
  /* fiche de révision avec logo, téléchargée directement (PDF pré-généré prioritaire) */
  const d=D[matKey];if(!d||!Array.isArray(d.fiches))return;
  const liste=d.fiches.map((x,i)=>({x,i})).filter(o=>o.x?.f&&(idx==null||o.i===idx));if(!liste.length)return;
  bulle('Préparation du PDF…');
  if(idx==null){
    const slug=(typeof MAT!=='undefined'&&MAT[matKey]?.[2])||String(matKey).replace(/^m_/,'');
    const url='pdf/fiches-'+slug+'.pdf';
    fetch(url,{method:'HEAD',cache:'no-cache'}).then(r=>{
      if(r.ok){
        const a=document.createElement('a');
        a.href=url;a.download='fiches-'+slug+'-ADeL.pdf';a.target='_blank';a.rel='noopener';
        document.body.append(a);a.click();a.remove();
        return true;
      }
      return false;
    }).catch(()=>false).then(ok=>{
      if(!ok)exporterFichesPDFLocal(matKey,idx,d,liste);
    });
    return;
  }
  exporterFichesPDFLocal(matKey,idx,d,liste);
}
function exporterFichesPDFLocal(matKey,idx,d,liste){
  const txt=s=>{const z=document.createElement('template');z.innerHTML=String(s??'');return pdfNettoie(z.content.textContent).trim()};
  Promise.all([jsPDFClass(),logoPNG()]).then(([J,logo])=>{
    const doc=new J({unit:'mm',format:'a4'}),M=18,L=174,BAS=278;let y=0;
    const police=(taille,gras,coul=[20,18,31])=>{doc.setFont('helvetica',gras?'bold':'normal');doc.setFontSize(taille);doc.setTextColor(...coul)};
    const page=()=>{doc.addPage();police(8,false,[110,110,118]);doc.text('ADeL · Fiche de révision',M,12);y=22};
    const place=h=>{if(y+h>BAS)page()};
    const para=(t,{taille=10.5,gras=false,x=M,larg=L,coul,apres=2}={})=>{police(taille,gras,coul);const lignes=doc.splitTextToSize(t,larg),h=taille*.52;for(const l of lignes){place(h);police(taille,gras,coul);doc.text(l,x,y);y+=h}y+=apres};
    const encadre=(label,t)=>{const fond=[246,246,247],trait=[20,18,31];police(10.5);const lignes=doc.splitTextToSize(t,L-12),h=lignes.length*5.2+11;place(Math.min(h,BAS-22));doc.setFillColor(...fond);doc.rect(M,y,L,h,'F');doc.setFillColor(...trait);doc.rect(M,y,1,h,'F');police(8,true,trait);doc.text(label,M+7,y+6);police(10.5);lignes.forEach((l,k)=>doc.text(l,M+7,y+12+k*5.2));y+=h+6};
    liste.forEach(({x,i},n)=>{const f=x.f;if(n)doc.addPage();
      if(logo)doc.addImage(logo,'PNG',M,10,44,25);else{police(20,true);doc.text('ADeL',M,26)}
      police(13,true);doc.text('FICHE DE RÉVISION',192,23,{align:'right'});
      police(9.5,false,[110,110,118]);doc.text(txt(d.titre)+' · '+nivDe(matKey),192,30,{align:'right'});
      doc.setDrawColor(20,18,31);doc.setLineWidth(.4);doc.line(M,39,192,39);y=50;
      police(9,true,[110,110,118]);doc.text('FICHE '+(i+1),M,y);y+=8;
      para(txt(x.t),{taille:20,gras:true,apres:1});doc.setFillColor(255,230,0);doc.rect(M,y-2.5,22,1.2,'F');y+=8;
      if(f.idee)encadre('L’IDÉE',txt(f.idee));
      const titre=t=>{place(32);y+=4;para(t,{taille:12.5,gras:true,apres:1});doc.setDrawColor(218,220,221);doc.setLineWidth(.3);doc.line(M,y-2,192,y-2);y+=4};
      if(f.compare){titre('Comparaison');const col=f.compare[0].length,larg=L/col;f.compare.forEach((r,k)=>{police(9.5,!k);const cel=r.map(c=>doc.splitTextToSize(txt(c),larg-4)),h=Math.max(...cel.map(c=>c.length))*4.6+4;place(h);police(9.5,!k);cel.forEach((c,j)=>{if(!k){doc.setFillColor(242,242,243);doc.rect(M+j*larg,y,larg,h,'F')}doc.setDrawColor(190,190,195);doc.rect(M+j*larg,y,larg,h);doc.text(c,M+j*larg+2,y+5)});y+=h});y+=6}
      if(f.html)for(const p of f.html.split(/<\/(?:p|li|h\d)>/)){const v=txt(p).trim();if(v)para(v)}
      for(const b of f.blocs||[]){titre(txt(b[0]));for(const l of b[1]||[]){place(6);doc.setFillColor(20,18,31);doc.circle(M+1.5,y-1.3,.8,'F');para(txt(l),{x:M+6,larg:L-6})}y+=3}
      if(f.piege)encadre('L’ERREUR À ÉVITER',txt(f.piege));
      if(f.refs)para('Textes et références : '+txt(f.refs),{taille:9,coul:[99,103,112]});
    });
    const total=doc.getNumberOfPages();for(let p=1;p<=total;p++){doc.setPage(p);police(8,false,[99,103,112]);doc.text('ADeL · Académie de droit en ligne',M,289);doc.text(p+' / '+total,192,289,{align:'right'})}
    const nom=(d.titre+(liste.length>1?' fiches de revision':' fiche '+(liste[0].i+1))).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').toLowerCase();
    doc.save(nom+'.pdf');
  }).catch(e=>{console.error(e);bulle('Le PDF n’a pas pu être créé. Vérifie ta connexion.')});
}
document.addEventListener('click',e=>{
  const bt=e.target.closest('[data-pdf]');
  if(!bt)return;
  e.preventDefault();e.stopPropagation();
  exporterFichesPDF(m,+bt.getAttribute('data-pdf'));
});
const br0=barre;barre=function(){br0();const v=document.querySelector('.v:not([hidden])');if(v?.id!=='matiere'||tab!=='fiches'||!D[m]?.fiches?.some(x=>x&&x.f))return;const d=document.createElement('div');d.className='w';d.dataset.barre='';const p=document.createElement('button');p.type='button';p.className='btn';p.innerHTML=pdfIco+'<span>Fiches en PDF</span>';p.onclick=()=>exporterFichesPDF(m,null);d.append(p);const t=v.querySelector(':scope>.top,:scope>.hero');t?t.after(d):v.prepend(d)};
/* commentaires et suggestions, validés dans Gestion */
const avis=async o=>{const r=await fetch('/api/avis',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).catch(()=>{throw new Error('Connecte-toi à Internet, puis réessaie.')}),j=await r.json().catch(()=>({erreur:'Le serveur d’avis n’est pas encore activé.'}));if(!r.ok||j.erreur)throw new Error(j.erreur||'Indisponible.');return j};
let _avisCache=[];
const _avisCardHtml=c=>{
  const n=Math.min(5,Math.max(1,Number(c.note)||5));
  const stars='★'.repeat(n)+'☆'.repeat(5-n);
  return `<article class="avis-card"><div class="avis-stars" aria-label="${n} sur 5">${stars}</div><p class="avis-txt">${E(c.texte)}</p><div class="avis-meta"><b>${E(c.pseudo||'Anonyme')}</b>${c.niveau?`<span>· ${E(c.niveau)}</span>`:''}</div></article>`;
};
const ouvreTousAvis=()=>{
  const el=document.createElement('div');el.className='edi';
  el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Tous les avis" style="width:min(760px,96vw);max-height:88vh;overflow:auto"><button type="button" class="croix" data-x="non" aria-label="Fermer">✕</button><h2 style="margin:0 0 6px">Avis des étudiants</h2><p class="aide" style="margin:0 0 16px">${_avisCache.length} avis publié${_avisCache.length>1?'s':''}. Vos retours nous aident à améliorer ADeL.</p><div class="avis-grid" style="margin-bottom:18px">${_avisCache.map(_avisCardHtml).join('')||'<p class="aide">Aucun avis pour le moment.</p>'}</div><div class="row"><button type="button" class="btn f" id="av-modal-add">Donner mon avis</button><button type="button" class="btn" data-x="non">Fermer</button></div></div>`;
  document.body.append(el);
  el.querySelector('#av-modal-add').onclick=()=>{el.remove();commentaires()};
  el.onclick=e=>{if(e.target===el)el.remove()};
  el.onkeydown=e=>{if(e.key==='Escape')el.remove()};
  el.querySelector('.croix')?.focus();
};
const chargeAvisPublics=async()=>{
  const grid=$('avis-home-grid'),btnAll=$('avis-all-btn');if(!grid)return;
  try{
    const r=await avis({action:'liste'});
    const L=Array.isArray(r.liste)?r.liste:[];
    _avisCache=L;
    if(!L.length){grid.innerHTML='<p class="aide" style="margin:0">Aucun avis publié pour le moment. Sois le premier à partager ton retour !</p>';if(btnAll)btnAll.hidden=true;return}
    grid.innerHTML=L.slice(0,3).map(_avisCardHtml).join('');
    if(btnAll){btnAll.hidden=L.length<=3;btnAll.textContent=`Voir tous les avis (${L.length})`}
  }catch(_){
    grid.innerHTML='<p class="aide" style="margin:0">Les avis s’afficheront ici dès que la connexion sera rétablie.</p>';
  }
};
setTimeout(chargeAvisPublics,400);
document.addEventListener('click',e=>{if(e.target.closest('#avis-all-btn')){e.preventDefault();ouvreTousAvis()}});
/* Bulle flottante discrète d'avis en bas à gauche sur les pages Cours / Bibliothèque */
{const fab=document.createElement('button');fab.type='button';fab.className='avis-fab';fab.hidden=true;fab.setAttribute('aria-label','Donner mon avis sur cette page');fab.title='Donner mon avis';
 fab.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
 fab.onclick=()=>commentaires();document.body.append(fab);
 const majFab=()=>{const h=(location.hash.slice(1)||'accueil').split('-')[0];const show=['cours','bibliotheque','matiere','article','lire','doc','niveau','l1','l2','ressources','methode'].includes(h)&&!document.querySelector('.cm.plein');fab.hidden=!show};
 addEventListener('hashchange',majFab);setInterval(majFab,600);majFab();}
/* Rappel périodique discret pour noter ADeL (3e visite, 1 fois par mois max) */
{const MOIS=30*864e5;let arDone=false,arEl=null;
 try{if(!sessionStorage.getItem('adel-visite-comptee')){sessionStorage.setItem('adel-visite-comptee','1');const v=Number(localStorage.getItem('adel-visites')||0)+1;localStorage.setItem('adel-visites',String(v))}}catch(err){console.warn('ADeL',err)}
 const peutRappel=()=>{
   if(arDone)return false;
   try{
     if(localStorage.getItem('adel-avis-envoye')==='1')return false;
     if(Number(localStorage.getItem('adel-visites')||0)<3)return false;
     const last=Number(localStorage.getItem('adel-avis-rappel-t')||0);
     if(last&&Date.now()-last<MOIS)return false;
   }catch(_){return false}
   const h=(location.hash.slice(1)||'accueil').split('-')[0];
   if(!['accueil','cours','bibliotheque','matiere','article','lire','doc','niveau','l1','l2','ressources','methode'].includes(h))return false;
   if(document.querySelector('.cm.plein,.edi'))return false;
   if(h==='matiere'&&typeof tab==='string'&&/quiz|flash|fc/i.test(tab))return false;
   return true;
 };
 const repousse=()=>{arDone=true;try{localStorage.setItem('adel-avis-rappel-t',String(Date.now()))}catch(err){console.warn('ADeL',err)};if(arEl)arEl.remove();arEl=null};
 const tenteRappel=()=>{
   if(arEl||!peutRappel())return;
   arEl=document.createElement('aside');arEl.className='avis-rappel';arEl.setAttribute('role','dialog');arEl.setAttribute('aria-label','Donner ton avis sur ADeL');
   arEl.innerHTML='<button type="button" class="ar-x" id="ar-x" aria-label="Fermer et rappeler plus tard">✕</button><strong>Comment est ton expérience sur ADeL ?</strong><p>Ton retour nous aide à améliorer ADeL et tes révisions.</p><div class="ar-act"><button type="button" class="btn f" id="ar-go">Donner mon avis</button><button type="button" class="btn" id="ar-later">Plus tard</button></div>';
   document.body.append(arEl);
   arEl.querySelector('#ar-go').onclick=()=>{repousse();commentaires()};
   arEl.querySelector('#ar-later').onclick=repousse;
   arEl.querySelector('#ar-x').onclick=repousse;
 };
 setTimeout(tenteRappel,8000);
 addEventListener('hashchange',()=>{if(arEl&&!peutRappel()){arEl.remove();arEl=null}else if(!arEl)setTimeout(tenteRappel,4000)});}
/* Son et vibreur (Quiz & Flashcards), désactivables dans Paramètres */
window.adelFeedback=(ok)=>{
  const sonOn=S.son!==false,vibOn=S.vib!==false;
  if(!ok&&vibOn&&typeof navigator!=='undefined'&&navigator.vibrate){try{navigator.vibrate(80)}catch(err){console.warn('ADeL',err)}}
  if(!sonOn)return;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    const ctx=window._adelACtx||(window._adelACtx=new AC());
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    const t0=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.connect(gain);gain.connect(ctx.destination);
    if(ok){
      osc.type='sine';osc.frequency.setValueAtTime(523.25,t0);osc.frequency.setValueAtTime(783.99,t0+0.08);
      gain.gain.setValueAtTime(0.001,t0);gain.gain.exponentialRampToValueAtTime(0.14,t0+0.02);gain.gain.exponentialRampToValueAtTime(0.001,t0+0.24);
      osc.start(t0);osc.stop(t0+0.25);
    }else{
      osc.type='sawtooth';osc.frequency.setValueAtTime(175,t0);osc.frequency.setValueAtTime(145,t0+0.09);
      gain.gain.setValueAtTime(0.001,t0);gain.gain.exponentialRampToValueAtTime(0.08,t0+0.02);gain.gain.exponentialRampToValueAtTime(0.001,t0+0.24);
      osc.start(t0);osc.stop(t0+0.25);
    }
  }catch(err){console.warn('ADeL',err)}
};
function commentaires(){const h=location.hash||'#accueil',v=document.querySelector('.v:not([hidden])');
 const titre=v?.id==='matiere'?D[m].titre+' : '+tab:(cible()?.[1]||v?.querySelector('h1')?.textContent.trim()||'ADeL');
 const sujet=encodeURIComponent('Avis ADeL : '+titre);
 let note=5;
 const el=document.createElement('div');el.className='edi';
 el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Donner mon avis" style="max-height:90vh;overflow:auto"><button type="button" class="croix" data-x="non" aria-label="Fermer">✕</button><h2>Donner mon avis</h2><p style="margin:8px 0 12px">Ton retour nous aide à améliorer ADeL.</p>
 <label for="av-ps">Prénom ou pseudo (optionnel)</label><input type="text" id="av-ps" placeholder="Ex. Fatou (ou laisse vide pour Anonyme)">
 <label for="av-niv">Niveau</label><select id="av-niv"><option value="">Choisir...</option><option value="L1">Licence 1</option><option value="L2">Licence 2</option><option value="L3">Licence 3</option><option value="Master">Master</option><option value="Autre">Autre</option></select>
 <label>Note globale</label><div class="av-stars-pick" id="av-stars">${[1,2,3,4,5].map(i=>`<button type="button" data-n="${i}" class="on" aria-label="${i} étoile${i>1?'s':''}">★</button>`).join('')}</div>
 <label for="av-txt">Ton avis ou ta suggestion</label><textarea id="av-txt" style="min-height:110px" placeholder="Ce qui t’aide, ce qui te gêne, ou une erreur repérée..."></textarea>
 <label style="display:flex;align-items:center;gap:8px;font-weight:400;margin:10px 0"><input type="checkbox" id="av-priv" style="width:20px;height:20px;min-height:20px"> Garder ce message privé (ne pas afficher publiquement)</label>
 <input type="text" id="av-hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
 <p class="aide" id="av-msg" aria-live="polite" style="margin:6px 0"></p>
 <div class="row"><button type="button" class="btn f" id="av-send">Envoyer mon avis</button><button type="button" class="btn" data-x="non">Fermer</button></div>
 <p class="aide" style="margin-top:10px">Besoin d’envoyer une capture d’écran ? <a href="mailto:adel.etudiants@gmail.com?subject=${sujet}">Écris par e-mail</a>.</p></div>`;
 document.body.append(el);
 const paintStars=()=>el.querySelectorAll('#av-stars button').forEach(b=>b.classList.toggle('on',+b.dataset.n<=note));
 el.querySelector('#av-stars').onclick=e=>{const b=e.target.closest('[data-n]');if(b){note=+b.dataset.n;paintStars()}};
 el.querySelector('#av-send').onclick=async()=>{
   const texte=el.querySelector('#av-txt').value.trim(),msg=el.querySelector('#av-msg'),btn=el.querySelector('#av-send');
   if(texte.length<5){msg.textContent='Écris au moins quelques mots avant d’envoyer.';return}
   btn.disabled=true;msg.textContent='Envoi en cours...';
   try{
     const r=await avis({action:'envoyer',pseudo:el.querySelector('#av-ps').value,niveau:el.querySelector('#av-niv').value,note,texte,type:el.querySelector('#av-priv').checked?'prive':'commentaire',cible:h,titre,website:el.querySelector('#av-hp').value});
     try{localStorage.setItem('adel-avis-envoye','1')}catch(err){console.warn('ADeL',err)}
     msg.textContent=r.message||'Merci pour ton avis !';
     el.querySelector('#av-txt').value='';
     if(r.publie)chargeAvisPublics();
     setTimeout(()=>el.remove(),1500);
   }catch(err){
     btn.disabled=false;msg.textContent=err.message||'Erreur lors de l’envoi.';
   }
 };
 el.onclick=e=>{if(e.target===el)el.remove()};el.onkeydown=e=>{if(e.key==='Escape')el.remove()};el.querySelector('.croix')?.focus()}
window.adelOuvrirAvis=commentaires;
document.addEventListener('click',e=>{const l=e.target.closest('#lavis,#avis-home-btn');if(l){e.preventDefault();commentaires()}});
/* validation dans la page Gestion */
{const s=document.createElement('section');s.className='w st';s.innerHTML='<h2>Commentaires et suggestions</h2><label for="ad-c">Mot de passe des commentaires</label><input type="password" id="ad-c" autocomplete="off"><div class="row"><button type="button" class="btn">Afficher les messages</button></div><div aria-live="polite"></div>';$('gestion').append(s);
 const L=s.lastElementChild,go=async(action,id)=>{try{const r=await avis({action,id,cle:s.querySelector('input').value});const nv=Number(r.non_vus||0),bd=$('g-avis-badge'),al=$('g-avis-alert');if(bd){bd.textContent=String(nv);bd.hidden=!nv}if(al)al.hidden=!nv;L.innerHTML=r.liste.map(c=>`<p><small>${E(c.titre)} · <a href="${E(c.cible.startsWith('#')?c.cible:'#accueil')}">voir</a> · ${c.type==='commentaire'?(c.publie?'public':'masqué'):'privé'}</small><br><b>${E(c.pseudo||'Anonyme')}</b>${c.niveau?' ('+E(c.niveau)+')':''} : ${E(c.texte)}<br>${c.type==='prive'||!c.publie?`<button type="button" data-a1="publier" data-id="${+c.id}">Rendre public</button> `:''}<button type="button" data-a1="supprimer" data-id="${+c.id}">Supprimer</button></p>`).join('')||'<p>Aucun message.</p>'}catch(e){L.textContent=e.message}};
 s.querySelector('.btn').onclick=()=>go('attente');
 L.onclick=e=>{const b=e.target.closest('[data-a1]');if(b&&(b.dataset.a1!=='supprimer'||confirm('Supprimer ce message ?')))go(b.dataset.a1,+b.dataset.id)}}
/* Téléchargement PDF unifié : fichier réel (pdf/ ou joint), sinon génération jsPDF */
const enregistrer=(blob,nom)=>{const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=nom;a.rel='noopener';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
window.addEventListener('click',async e=>{
  const b=e.target.closest?.('[data-export-text]');
  if(!b||document.body.classList.contains('edite'))return;
  const c=b.dataset.exportText,url=pdfDeCode(c),nom=url?url.split('/').pop():(c||'texte')+'.pdf';
  e.preventDefault();e.stopPropagation();
  bulle('Préparation du PDF…');
  if(url){
    try{
      const r=await fetch(url,{cache:'no-cache'});
      const ct=(r.headers.get('content-type')||'').toLowerCase();
      if(r.ok&&!ct.includes('text/html')){
        const blob=await r.blob();
        if(blob.size>500)return enregistrer(blob,nom);
      }
    }catch(err){console.warn('ADeL',err)}
  }
  exporterTextePDF(c).catch(()=>url?window.open(url,'_blank','noopener'):bulle('Le PDF n’a pas pu être chargé. Vérifie ta connexion.'));
},true);
/* une flèche : vers le bas quand on descend, vers le haut quand on remonte */
{const b=document.createElement('button');b.type='button';b.className='haut';b.hidden=true;document.body.append(b);let avant=scrollY,bas=false;
 const sens=v=>{bas=v;const t=v?'Aller tout en bas':'Remonter en haut';b.setAttribute('aria-label',t);b.title=t;b.innerHTML=ico(v?'<path d="M12 5v14M5 12l7 7 7-7"/>':'<path d="M12 19V5M5 12l7-7 7 7"/>')};sens(false);
 b.onclick=()=>scrollTo({top:bas?document.documentElement.scrollHeight:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 addEventListener('scroll',()=>{const y=scrollY,fin=document.documentElement.scrollHeight-innerHeight;if(Math.abs(y-avant)>8){sens(y>avant);avant=y}if(y>=fin-80)sens(false);b.hidden=y<300},{passive:true})}
/* documents du dossier pdf/ : outil de mise à jour côté Gestion uniquement (la liste brute reste masquée côté Bibliothèque) */
{
 const g=document.createElement('section');g.className='w st';g.innerHTML='<h2>Documents du dossier pdf</h2><p class="aide">Après avoir ajouté des PDF dans le dossier pdf sur GitHub, connecte-toi ci-dessus puis mets à jour la liste.</p><div class="row"><button type="button" class="btn f">Mettre à jour la bibliothèque</button></div><p class="aide" aria-live="polite"></p>';$('gestion').append(g);
 g.querySelector('button').onclick=async()=>{const m=g.lastElementChild;let c=null;try{c=JSON.parse(sessionStorage.getItem('adel-acces'))}catch(err){console.warn('ADeL',err)}if(!c){m.textContent='Connecte-toi d’abord en haut de cette page.';return}
  const gh=(ch,o={})=>fetch(`https://api.github.com/repos/${c.d}/contents/${ch}`,{cache:'no-store',...o,headers:{Authorization:'Bearer '+c.k,Accept:'application/vnd.github+json'}});
  try{m.textContent='Lecture du dossier…';const r=await gh('pdf');if(!r.ok)throw 0;const noms=(await r.json()).filter(f=>f.type==='file'&&/\.pdf$/i.test(f.name)).map(f=>f.name).sort((a,b)=>a.localeCompare(b,'fr'));
   const old=await gh('pdf/liste.json'),sha=old.ok?(await old.json()).sha:undefined;
   const w=await gh('pdf/liste.json',{method:'PUT',body:JSON.stringify({message:'Liste des PDF',content:btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(noms)))),sha})});if(!w.ok)throw 0;
   m.textContent=noms.length+' documents enregistrés. Ils apparaîtront dans la Bibliothèque après la mise en ligne, dans quelques minutes.'}catch(e){m.textContent='La liste n’a pas pu être mise à jour. Vérifie la connexion, le dépôt et le dossier pdf.'}}}
/* téléchargement hors connexion au choix, puis automatique ; retrait groupé des anciens documents */
{const z=document.createElement('div');z.className='w';z.innerHTML='<div class="row" style="margin-top:44px"><button type="button" class="btn"></button></div><p class="aide" aria-live="polite"></p>';$('bibliotheque').append(z);
 const b=z.querySelector('button'),p=z.lastElementChild,etat=()=>b.textContent=S.hl?'Documents hors connexion : actualiser':'Télécharger pour lire hors connexion';etat();
 b.onclick=()=>{if(!navigator.serviceWorker?.controller){p.textContent='Recharge la page une fois, puis réessaie.';return}if(!S.hl&&!confirm('Télécharger tous les documents ? Cela peut consommer beaucoup de données : le Wi-Fi est conseillé.'))return;S.hl=true;save();etat();p.textContent='Téléchargement en cours, garde la page ouverte…';
  synchro(r=>p.textContent=r.ok<r.total?`${r.ok} documents sur ${r.total} enregistrés. Touche à nouveau le bouton pour réessayer.`:`Les ${r.total} documents sont disponibles hors connexion. Les nouveaux seront ajoutés automatiquement.`)};
 const g=document.createElement('section');g.className='w st';g.innerHTML='<h2>Retirer les anciens documents</h2><p class="aide">Retire de la liste des documents ajoutés par cette page. Les fichiers restent sur GitHub.</p><div class="row"><button type="button" class="btn">Afficher la liste</button></div><div></div><p class="aide" aria-live="polite"></p>';$('gestion').append(g);
 const L=g.children[3],msg=g.lastElementChild;
 const acces=()=>{try{return JSON.parse(sessionStorage.getItem('adel-acces'))}catch(e){return null}};
 const gh=(c,o={})=>fetch(`https://api.github.com/repos/${c.d}/contents/ajouts.json`,{cache:'no-store',...o,headers:{Authorization:'Bearer '+c.k,Accept:o.method?'application/vnd.github+json':'application/vnd.github.raw+json'}});
 const lit=async c=>{const r=await gh(c);if(!r.ok)throw 0;return r.json()};
 g.querySelector('.btn').onclick=async()=>{const c=acces();if(!c){msg.textContent='Connecte-toi d’abord en haut de cette page.';return}
  try{const j=await lit(c),D2=(j.ajouts||[]).filter(a=>a.type!=='audio');L.innerHTML=D2.length?'<p><label><input type="checkbox" data-tous> Tout cocher</label></p>'+D2.map(a=>`<p><label><input type="checkbox" value="${E(a.id)}"> ${E(a.titre||a.id)}</label></p>`).join('')+'<div class="row"><button type="button" data-ret>Retirer les documents cochés</button></div>':'<p>Aucun document.</p>';msg.textContent=''}catch(e){msg.textContent='Lecture impossible. Vérifie la connexion et le dépôt.'}};
 L.onchange=e=>{if(e.target.matches('[data-tous]'))L.querySelectorAll('input[value]').forEach(x=>x.checked=e.target.checked)};
 L.onclick=async e=>{if(!e.target.matches('[data-ret]'))return;const ids=[...L.querySelectorAll('input[value]:checked')].map(x=>x.value),c=acces();if(!ids.length||!c||!confirm('Retirer '+ids.length+' document(s) ?'))return;
  try{msg.textContent='Enregistrement…';const m=await fetch(`https://api.github.com/repos/${c.d}/contents/ajouts.json`,{cache:'no-store',headers:{Authorization:'Bearer '+c.k}});if(!m.ok)throw 0;const sha=(await m.json()).sha,j=await lit(c);j.ajouts=j.ajouts.filter(a=>!ids.includes(String(a.id)));
   const u=new TextEncoder().encode(JSON.stringify(j,null,1));let t='';for(let i=0;i<u.length;i+=30000)t+=String.fromCharCode(...u.subarray(i,i+30000));
   const r=await gh(c,{method:'PUT',body:JSON.stringify({message:'Retrait de documents',content:btoa(t),sha})});if(!r.ok)throw 0;L.innerHTML='';msg.textContent=ids.length+' document(s) retiré(s). La mise en ligne prend quelques minutes.'}catch(x){msg.textContent='Le retrait n’a pas fonctionné. Rien n’a été modifié : réessaie.'}}}
/* textes des fenêtres, modifiables depuis Gestion (ajouts.json : textesFen) */
{const T=["Commentaires", "Une suggestion ?", "Type de message", "Commentaire public", "Commentaire privé", "Ton pseudonyme (facultatif)", "Ton message (obligatoire)", "Un commentaire public apparaît après validation. Un commentaire privé n’est visible que par l’administrateur. N’écris aucune information personnelle.", "Envoyer", "Aucun commentaire pour le moment.", "Merci, ton message a été envoyé.", "Classement du mois", "Prêt(e) à relever le défi ?", "Entrer dans le classement", "Ton pseudonyme (pas ton vrai nom)", "Supprimer ma participation", "Meilleur juriste du mois dernier", "Personne pour le moment. Sois le premier.", "Mes révisions", "À revoir", "Favoris", "Progression", "Revoir maintenant", "Voir la réponse", "Encore à revoir", "C’est acquis", "Rien à revoir pour le moment. Tes erreurs au quiz arriveront ici.", "Ajouté aux favoris", "Retiré des favoris", "Classement", "Avis"];let R={};
 const applique=()=>{if(!Object.keys(R).length)return;for(const z of document.querySelectorAll('.edi,.bulle,[data-barre]')){const w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(Object.hasOwn(R,t)&&R[t]!==t&&!n.parentElement.closest('[data-l] p,td,textarea'))n.nodeValue=n.nodeValue.replace(t,()=>R[t])}}};
 new MutationObserver(applique).observe(document.body,{childList:true,subtree:true});
 fetch('ajouts.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{R=j.textesFen||{};applique()}).catch(()=>{});
 const g=document.createElement('section');g.className='w st';g.innerHTML='<h2>Textes des fenêtres</h2><p class="aide">Écris le nouveau texte sous celui que tu veux changer. Laisse vide pour garder le texte d’origine.</p><details><summary>Afficher les textes</summary>'+T.map((t,i)=>`<p><label for="tf${i}">${E(t)}</label><input type="text" id="tf${i}"></p>`).join('')+'<div class="row"><button type="button" class="btn f">Enregistrer les textes</button></div></details><p class="aide" aria-live="polite"></p>';$('gestion').append(g);
 const msg=g.lastElementChild,det=g.querySelector('details');
 det.ontoggle=()=>{if(det.open)T.forEach((t,i)=>{const c=$('tf'+i);if(!c.value)c.value=R[t]||''})};
 g.querySelector('button').onclick=async()=>{let c=null;try{c=JSON.parse(sessionStorage.getItem('adel-acces'))}catch(err){console.warn('ADeL',err)}if(!c){msg.textContent='Connecte-toi d’abord en haut de cette page.';return}
  const gh=(accept,o={})=>fetch(`https://api.github.com/repos/${c.d}/contents/ajouts.json`,{cache:'no-store',...o,headers:{Authorization:'Bearer '+c.k,Accept:accept}});
  try{msg.textContent='Enregistrement…';const m=await gh('application/vnd.github+json');if(!m.ok&&m.status!==404)throw 0;let j={textes:{},ajouts:[]},sha;if(m.ok){sha=(await m.json()).sha;const r=await gh('application/vnd.github.raw+json');if(!r.ok)throw 0;j=await r.json()}
   const N={};T.forEach((t,i)=>{const v=$('tf'+i).value.trim();if(v)N[t]=v});j.textesFen=N;
   const u=new TextEncoder().encode(JSON.stringify(j,null,1));let s='';for(let i=0;i<u.length;i+=30000)s+=String.fromCharCode(...u.subarray(i,i+30000));
   const w=await gh('application/vnd.github+json',{method:'PUT',body:JSON.stringify({message:'Textes des fenêtres',content:btoa(s),sha})});if(!w.ok)throw 0;R=N;msg.textContent='Enregistré. La mise en ligne prend quelques minutes.'}catch(e){msg.textContent='L’enregistrement n’a pas fonctionné. Tes textes sont toujours là : réessaie.'}}}
function synchro(cb){navigator.serviceWorker?.ready.then(r=>{const c=new MessageChannel();c.port1.onmessage=e=>cb?.(e.data);r.active?.postMessage(S.hl?'tout':'synchro',[c.port2])})}
if('serviceWorker' in navigator){let rechargement=false;const majSW=reg=>{if(!reg)return;reg.update().catch(()=>{});if(reg.waiting&&navigator.serviceWorker.controller)reg.waiting.postMessage('skipWaiting')};navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rechargement)return;rechargement=true;location.reload()});navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{majSW(reg);reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(!nw)return;nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller)nw.postMessage('skipWaiting')})});addEventListener('online',()=>{majSW(reg);synchro()});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&navigator.onLine)majSW(reg)})}).catch(()=>{});synchro()}
addEventListener('hashchange',route);
route(true);
}
