import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT = process.cwd()

export async function getModuleMeta(id:string){
  if(id==='rekenen-g4'){
    return {
      id, title: 'Rekenen – Groep 4', groep: 4, vak: 'Rekenen-wiskunde',
      lessons: [
        { slug: 'splitsen-tot-20', title: 'Splitsen tot 20', estimatedMinutes: 15 },
        { slug: 'structureren-tientallen', title: 'Structureren van tientallen', estimatedMinutes: 15 },
        { slug: 'automatiseren-tafels-2-5-10', title: 'Automatiseren tafels 2/5/10', estimatedMinutes: 15 },
        { slug: 'optellen-over-tien', title: 'Optellen over het tiental', estimatedMinutes: 15 },
        { slug: 'aftrekken-over-tien', title: 'Aftrekken over het tiental', estimatedMinutes: 15 },
        { slug: 'meten-lengte-basis', title: 'Meten: lengte (basis)', estimatedMinutes: 15 }
      ]
    }
  }
  if(id==='taal-g4'){
    return {
      id, title: 'Taal – Groep 4', groep: 4, vak: 'Nederlands',
      lessons: [
        { slug: 'letters-klanken-g4', title: 'Letters en klanken', estimatedMinutes: 15 },
        { slug: 'woorden-lezen-g4', title: 'Woorden lezen', estimatedMinutes: 15 },
        { slug: 'zinnen-begrijpen-g4', title: 'Zinnen begrijpen', estimatedMinutes: 15 },
        { slug: 'verhalen-luisteren-g4', title: 'Verhalen luisteren', estimatedMinutes: 15 },
        { slug: 'schrijven-letters-g4', title: 'Letters schrijven', estimatedMinutes: 15 },
        { slug: 'spelling-basis-g4', title: 'Spelling basis', estimatedMinutes: 15 }
      ]
    }
  }
  if(id==='wereldorientatie-g4'){
    return {
      id, title: 'Wereldoriëntatie – Groep 4', groep: 4, vak: 'Wereldoriëntatie',
      lessons: [
        { slug: 'mijn-familie-g4', title: 'Mijn familie', estimatedMinutes: 20 },
        { slug: 'dieren-om-ons-heen-g4', title: 'Dieren om ons heen', estimatedMinutes: 20 },
        { slug: 'seizoenen-weer-g4', title: 'Seizoenen en weer', estimatedMinutes: 20 },
        { slug: 'mijn-buurt-g4', title: 'Mijn buurt', estimatedMinutes: 20 },
        { slug: 'vroeger-nu-g4', title: 'Vroeger en nu', estimatedMinutes: 20 },
        { slug: 'planten-groeien-g4', title: 'Hoe planten groeien', estimatedMinutes: 20 }
      ]
    }
  }
  if(id==='creatief-g4'){
    return {
      id, title: 'Creatief – Groep 4', groep: 4, vak: 'Creatieve vakken',
      lessons: [
        { slug: 'tekenen-vormen-g4', title: 'Tekenen met vormen', estimatedMinutes: 25 },
        { slug: 'kleuren-mengen-g4', title: 'Kleuren mengen', estimatedMinutes: 25 },
        { slug: 'muziek-ritme-g4', title: 'Muziek en ritme', estimatedMinutes: 25 },
        { slug: 'knutselen-papier-g4', title: 'Knutselen met papier', estimatedMinutes: 25 },
        { slug: 'dansen-bewegen-g4', title: 'Dansen en bewegen', estimatedMinutes: 25 },
        { slug: 'verhaal-vertellen-g4', title: 'Verhaal vertellen', estimatedMinutes: 25 }
      ]
    }
  }
  if(id==='nederlands-g5'){
    return {
      id, title: 'Nederlands – Groep 5', groep: 5, vak: 'Nederlands',
      lessons: [
        { slug: 'woordenschat-synoniemen', title: 'Woordenschat: synoniemen', estimatedMinutes: 15 },
        { slug: 'werkwoorden-tegenwoordige-tijd', title: 'Werkwoorden: TT', estimatedMinutes: 15 },
        { slug: 'begrijpendlezen-hoofdgedachte', title: 'Begrijpend lezen: hoofdgedachte', estimatedMinutes: 15 },
        { slug: 'samenvatten-kernzinnen', title: 'Samenvatten met kernzinnen', estimatedMinutes: 15 },
        { slug: 'spelling-verdubbeling', title: 'Spelling: verdubbeling', estimatedMinutes: 15 },
        { slug: 'spreken-luisteren-samenvatten', title: 'Spreken/luisteren: samenvatten', estimatedMinutes: 15 }
      ]
    }
  }
  if(id==='rekenen-g5'){
    return {
      id, title: 'Rekenen – Groep 5', groep: 5, vak: 'Rekenen-wiskunde',
      lessons: [
        { slug: 'getallen-tot-1000-g5', title: 'Getallen tot 1000', estimatedMinutes: 15 },
        { slug: 'optellen-aftrekken-g5', title: 'Optellen en aftrekken', estimatedMinutes: 15 },
        { slug: 'tafels-tot-10-g5', title: 'Tafels tot 10', estimatedMinutes: 15 },
        { slug: 'breuken-basis-g5', title: 'Breuken basis', estimatedMinutes: 15 },
        { slug: 'meten-tijd-g5', title: 'Meten: tijd', estimatedMinutes: 15 },
        { slug: 'meetkunde-vlakke-figuren-g5', title: 'Meetkunde: vlakke figuren', estimatedMinutes: 15 }
      ]
    }
  }
  if(id==='wereldorientatie-g5'){
    return {
      id, title: 'Wereldoriëntatie – Groep 5', groep: 5, vak: 'Wereldoriëntatie',
      lessons: [
        { slug: 'nederland-provincies-g5', title: 'Nederland en provincies', estimatedMinutes: 20 },
        { slug: 'water-kringloop-g5', title: 'De waterkringloop', estimatedMinutes: 20 },
        { slug: 'romeinse-tijd-g5', title: 'De Romeinse tijd', estimatedMinutes: 20 },
        { slug: 'lichaam-gezondheid-g5', title: 'Lichaam en gezondheid', estimatedMinutes: 20 },
        { slug: 'europa-landen-g5', title: 'Europa en landen', estimatedMinutes: 20 },
        { slug: 'milieu-natuur-g5', title: 'Milieu en natuur', estimatedMinutes: 20 }
      ]
    }
  }
  if(id==='creatief-g5'){
    return {
      id, title: 'Creatief – Groep 5', groep: 5, vak: 'Creatieve vakken',
      lessons: [
        { slug: 'schilderen-technieken-g5', title: 'Schilderen technieken', estimatedMinutes: 25 },
        { slug: 'beeldhouwen-klei-g5', title: 'Beeldhouwen met klei', estimatedMinutes: 25 },
        { slug: 'muziek-instrumenten-g5', title: 'Muziek en instrumenten', estimatedMinutes: 25 },
        { slug: 'theater-toneelspel-g5', title: 'Theater en toneelspel', estimatedMinutes: 25 },
        { slug: 'fotografie-basis-g5', title: 'Fotografie basis', estimatedMinutes: 25 },
        { slug: 'digitaal-ontwerpen-g5', title: 'Digitaal ontwerpen', estimatedMinutes: 25 }
      ]
    }
  }
  // Group 6 modules
  if(id==='nederlands-g6'){
    return {
      id, title: 'Nederlands – Groep 6', groep: 6, vak: 'Nederlands',
      lessons: [
        { slug: 'literatuur-verhalen-g6', title: 'Literatuur en verhalen', estimatedMinutes: 20 },
        { slug: 'argumenteren-discussie-g6', title: 'Argumenteren en discussie', estimatedMinutes: 20 },
        { slug: 'creatief-schrijven-g6', title: 'Creatief schrijven', estimatedMinutes: 20 },
        { slug: 'woordenschat-uitbreiden-g6', title: 'Woordenschat uitbreiden', estimatedMinutes: 20 },
        { slug: 'grammatica-zinsbouw-g6', title: 'Grammatica en zinsbouw', estimatedMinutes: 20 },
        { slug: 'presenteren-spreken-g6', title: 'Presenteren en spreken', estimatedMinutes: 20 }
      ]
    }
  }
  if(id==='rekenen-g6'){
    return {
      id, title: 'Rekenen – Groep 6', groep: 6, vak: 'Rekenen-wiskunde',
      lessons: [
        { slug: 'breuken-decimalen-g6', title: 'Breuken en decimalen', estimatedMinutes: 20 },
        { slug: 'procenten-verhoudingen-g6', title: 'Procenten en verhoudingen', estimatedMinutes: 20 },
        { slug: 'meetkunde-ruimte-g6', title: 'Meetkunde en ruimte', estimatedMinutes: 20 },
        { slug: 'grafieken-tabellen-g6', title: 'Grafieken en tabellen', estimatedMinutes: 20 },
        { slug: 'rekenen-hoofdrekenen-g6', title: 'Rekenen en hoofdrekenen', estimatedMinutes: 20 },
        { slug: 'probleem-oplossen-g6', title: 'Problemen oplossen', estimatedMinutes: 20 }
      ]
    }
  }
  if(id==='wereldorientatie-g6'){
    return {
      id, title: 'Wereldoriëntatie – Groep 6', groep: 6, vak: 'Wereldoriëntatie',
      lessons: [
        { slug: 'middeleeuwen-ridders-g6', title: 'Middeleeuwen en ridders', estimatedMinutes: 25 },
        { slug: 'ontdekkingsreizen-g6', title: 'Ontdekkingsreizen', estimatedMinutes: 25 },
        { slug: 'europa-eu-g6', title: 'Europa en de EU', estimatedMinutes: 25 },
        { slug: 'klimaat-weer-g6', title: 'Klimaat en weer', estimatedMinutes: 25 },
        { slug: 'democratie-politiek-g6', title: 'Democratie en politiek', estimatedMinutes: 25 },
        { slug: 'duurzaamheid-milieu-g6', title: 'Duurzaamheid en milieu', estimatedMinutes: 25 }
      ]
    }
  }
  if(id==='creatief-g6'){
    return {
      id, title: 'Creatief – Groep 6', groep: 6, vak: 'Creatieve vakken',
      lessons: [
        { slug: 'kunst-geschiedenis-g6', title: 'Kunstgeschiedenis', estimatedMinutes: 30 },
        { slug: 'multimedia-projecten-g6', title: 'Multimedia projecten', estimatedMinutes: 30 },
        { slug: 'muziek-componeren-g6', title: 'Muziek componeren', estimatedMinutes: 30 },
        { slug: 'drama-improvisatie-g6', title: 'Drama en improvisatie', estimatedMinutes: 30 },
        { slug: 'design-thinking-g6', title: 'Design thinking', estimatedMinutes: 30 },
        { slug: 'culturele-projecten-g6', title: 'Culturele projecten', estimatedMinutes: 30 }
      ]
    }
  }
  // Group 7 modules
  if(id==='nederlands-g7'){
    return {
      id, title: 'Nederlands – Groep 7', groep: 7, vak: 'Nederlands',
      lessons: [
        { slug: 'tekstanalyse-kritiek-g7', title: 'Tekstanalyse en kritiek', estimatedMinutes: 25 },
        { slug: 'debatteren-overtuigen-g7', title: 'Debatteren en overtuigen', estimatedMinutes: 25 },
        { slug: 'journalistiek-nieuws-g7', title: 'Journalistiek en nieuws', estimatedMinutes: 25 },
        { slug: 'poëzie-rijm-g7', title: 'Poëzie en rijm', estimatedMinutes: 25 },
        { slug: 'taalvariatie-dialecten-g7', title: 'Taalvariatie en dialecten', estimatedMinutes: 25 },
        { slug: 'onderzoek-bronnen-g7', title: 'Onderzoek en bronnen', estimatedMinutes: 25 }
      ]
    }
  }
  if(id==='rekenen-g7'){
    return {
      id, title: 'Rekenen – Groep 7', groep: 7, vak: 'Rekenen-wiskunde',
      lessons: [
        { slug: 'algebra-vergelijkingen-g7', title: 'Algebra en vergelijkingen', estimatedMinutes: 25 },
        { slug: 'statistiek-kansrekening-g7', title: 'Statistiek en kansrekening', estimatedMinutes: 25 },
        { slug: 'meetkunde-berekeningen-g7', title: 'Meetkunde berekeningen', estimatedMinutes: 25 },
        { slug: 'financiele-rekenkunde-g7', title: 'Financiële rekenkunde', estimatedMinutes: 25 },
        { slug: 'logisch-redeneren-g7', title: 'Logisch redeneren', estimatedMinutes: 25 },
        { slug: 'wiskundige-modellen-g7', title: 'Wiskundige modellen', estimatedMinutes: 25 }
      ]
    }
  }
  if(id==='wereldorientatie-g7'){
    return {
      id, title: 'Wereldoriëntatie – Groep 7', groep: 7, vak: 'Wereldoriëntatie',
      lessons: [
        { slug: 'gouden-eeuw-g7', title: 'De Gouden Eeuw', estimatedMinutes: 30 },
        { slug: 'industriele-revolutie-g7', title: 'Industriële revolutie', estimatedMinutes: 30 },
        { slug: 'wereldoorlogen-g7', title: 'Wereldoorlogen', estimatedMinutes: 30 },
        { slug: 'globalisering-g7', title: 'Globalisering', estimatedMinutes: 30 },
        { slug: 'mensenrechten-g7', title: 'Mensenrechten', estimatedMinutes: 30 },
        { slug: 'technologie-samenleving-g7', title: 'Technologie en samenleving', estimatedMinutes: 30 }
      ]
    }
  }
  if(id==='creatief-g7'){
    return {
      id, title: 'Creatief – Groep 7', groep: 7, vak: 'Creatieve vakken',
      lessons: [
        { slug: 'film-video-g7', title: 'Film en video maken', estimatedMinutes: 35 },
        { slug: 'digitale-kunst-g7', title: 'Digitale kunst', estimatedMinutes: 35 },
        { slug: 'muziek-produceren-g7', title: 'Muziek produceren', estimatedMinutes: 35 },
        { slug: 'mode-design-g7', title: 'Mode en design', estimatedMinutes: 35 },
        { slug: 'architectuur-g7', title: 'Architectuur', estimatedMinutes: 35 },
        { slug: 'performance-art-g7', title: 'Performance art', estimatedMinutes: 35 }
      ]
    }
  }
  // Group 8 modules
  if(id==='nederlands-g8'){
    return {
      id, title: 'Nederlands – Groep 8', groep: 8, vak: 'Nederlands',
      lessons: [
        { slug: 'eindtoets-voorbereiding-g8', title: 'Eindtoets voorbereiding', estimatedMinutes: 30 },
        { slug: 'academisch-schrijven-g8', title: 'Academisch schrijven', estimatedMinutes: 30 },
        { slug: 'literatuur-klassiekers-g8', title: 'Literatuur klassiekers', estimatedMinutes: 30 },
        { slug: 'media-geletterdheid-g8', title: 'Mediageletterdheid', estimatedMinutes: 30 },
        { slug: 'toekomst-taal-g8', title: 'Toekomst van taal', estimatedMinutes: 30 },
        { slug: 'voortgezet-onderwijs-g8', title: 'Voorbereiding VO', estimatedMinutes: 30 }
      ]
    }
  }
  if(id==='rekenen-g8'){
    return {
      id, title: 'Rekenen – Groep 8', groep: 8, vak: 'Rekenen-wiskunde',
      lessons: [
        { slug: 'eindtoets-rekenen-g8', title: 'Eindtoets rekenen', estimatedMinutes: 30 },
        { slug: 'gevorderde-algebra-g8', title: 'Gevorderde algebra', estimatedMinutes: 30 },
        { slug: 'complexe-meetkunde-g8', title: 'Complexe meetkunde', estimatedMinutes: 30 },
        { slug: 'praktische-wiskunde-g8', title: 'Praktische wiskunde', estimatedMinutes: 30 },
        { slug: 'wiskundige-bewijzen-g8', title: 'Wiskundige bewijzen', estimatedMinutes: 30 },
        { slug: 'voorbereiding-havo-vwo-g8', title: 'Voorbereiding HAVO/VWO', estimatedMinutes: 30 }
      ]
    }
  }
  if(id==='wereldorientatie-g8'){
    return {
      id, title: 'Wereldoriëntatie – Groep 8', groep: 8, vak: 'Wereldoriëntatie',
      lessons: [
        { slug: 'moderne-geschiedenis-g8', title: 'Moderne geschiedenis', estimatedMinutes: 35 },
        { slug: 'internationale-politiek-g8', title: 'Internationale politiek', estimatedMinutes: 35 },
        { slug: 'economie-handel-g8', title: 'Economie en handel', estimatedMinutes: 35 },
        { slug: 'wetenschap-onderzoek-g8', title: 'Wetenschap en onderzoek', estimatedMinutes: 35 },
        { slug: 'ethiek-filosofie-g8', title: 'Ethiek en filosofie', estimatedMinutes: 35 },
        { slug: 'toekomst-carriere-g8', title: 'Toekomst en carrière', estimatedMinutes: 35 }
      ]
    }
  }
  if(id==='creatief-g8'){
    return {
      id, title: 'Creatief – Groep 8', groep: 8, vak: 'Creatieve vakken',
      lessons: [
        { slug: 'portfolio-ontwikkeling-g8', title: 'Portfolio ontwikkeling', estimatedMinutes: 40 },
        { slug: 'ondernemerschap-g8', title: 'Ondernemerschap', estimatedMinutes: 40 },
        { slug: 'sociale-impact-g8', title: 'Sociale impact projecten', estimatedMinutes: 40 },
        { slug: 'interdisciplinair-g8', title: 'Interdisciplinaire projecten', estimatedMinutes: 40 },
        { slug: 'presentatie-vaardigheden-g8', title: 'Presentatievaardigheden', estimatedMinutes: 40 },
        { slug: 'creatieve-carriere-g8', title: 'Creatieve carrière paden', estimatedMinutes: 40 }
      ]
    }
  }
  throw new Error('unknown module id')
}

export async function getLesson(slug:string){
  const map: Record<string,string> = {
    'splitsen-tot-20': 'content/lessons/rekenen-g4/01-splitsen-tot-20.mdx',
    'structureren-tientallen': 'content/lessons/rekenen-g4/02-structureren-tientallen.mdx',
    'automatiseren-tafels-2-5-10': 'content/lessons/rekenen-g4/03-automatiseren-tafels-2-5-10.mdx',
    'optellen-over-tien': 'content/lessons/rekenen-g4/04-optellen-over-tien.mdx',
    'aftrekken-over-tien': 'content/lessons/rekenen-g4/05-aftrekken-over-tien.mdx',
    'meten-lengte-basis': 'content/lessons/rekenen-g4/06-metendag-lengte-basis.mdx',
    'woordenschat-synoniemen': 'content/lessons/nederlands-g5/01-woordenschat-synoniemen.mdx',
    'werkwoorden-tegenwoordige-tijd': 'content/lessons/nederlands-g5/02-werkwoorden-tegenwoordige-tijd.mdx',
    'begrijpendlezen-hoofdgedachte': 'content/lessons/nederlands-g5/03-begrijpendlezen-hoofdgedachte.mdx',
    'samenvatten-kernzinnen': 'content/lessons/nederlands-g5/04-samenvatten-kernzinnen.mdx',
    'spelling-verdubbeling': 'content/lessons/nederlands-g5/05-spelling-verdubbeling.mdx',
    'spreken-luisteren-samenvatten': 'content/lessons/nederlands-g5/06-spreken-luisteren-samenvatten.mdx'
  }
  const file = map[slug]
  const mdx = await fs.readFile(path.join(ROOT, file), 'utf8').catch(()=>defaultMDX(slug))
  const meta = parseFrontMatter(mdx)
  return { ...meta, mdx, quizId: meta.quizId }
}

export async function getQuiz(id:string){
  const file = {
    'qz-rekenen-g4-splitsen': 'content/quizzes/qz-rekenen-g4-splitsen.json',
    'qz-rekenen-g4-over-tien': 'content/quizzes/qz-rekenen-g4-over-tien.json',
    'qz-nl-g5-hoofdgedachte': 'content/quizzes/qz-nl-g5-hoofdgedachte.json'
  }[id]
  
  if (!file) {
    return { items: [] }
  }
  
  const json = await fs.readFile(path.join(ROOT, file), 'utf8').catch(()=>'{"items":[]}')
  return JSON.parse(json)
}

function parseFrontMatter(mdx:string){
  const m = mdx.match(/^---([\s\S]*?)---/)
  const meta:any = {}
  if(m){
    m[1].split('\n').forEach(l=>{
      const [k,...rest] = l.split(':')
      if(!k) return; meta[k.trim()] = rest.join(':').trim()
    })
  }
  return {
    title: meta.title || 'Les',
    groep: Number(meta.groep)||0,
    vak: meta.vak || '',
    quizId: meta.quizId || ''
  }
}

function defaultMDX(slug:string){
  return `---\ntitle: Placeholder\nquizId: ''\n---\n# Les ontbreekt\nNog geen inhoud voor ${slug}.`
}
