import type { AccessLevel } from '../components/AccessBadge/AccessBadge'
import type { AccessFeature } from '../components/AccessibilityCard/AccessibilityCard'
import type { Feature } from './filters'
import type { Product } from '../components/ProductSwitch/ProductSwitch'
import danskJoediskMuseum from '../assets/attractions/dansk-joedisk-museum.jpg'
import nationalmuseet from '../assets/attractions/nationalmuseet.jpg'
import planetarium from '../assets/attractions/planetarium.jpg'
import rosenborgSlot from '../assets/attractions/rosenborg-slot.jpg'
import smk from '../assets/attractions/smk.jpg'
import tivoli from '../assets/attractions/tivoli.jpg'
import danskJoediskMuseumHero from '../assets/attractions/hero/dansk-joedisk-museum.jpg'
import nationalmuseetHero from '../assets/attractions/hero/nationalmuseet.jpg'
import planetariumHero from '../assets/attractions/hero/planetarium.jpg'
import rosenborgSlotHero from '../assets/attractions/hero/rosenborg-slot.jpg'
import smkHero from '../assets/attractions/hero/smk.jpg'
import tivoliHero from '../assets/attractions/hero/tivoli.jpg'

/*
 * Tivoli og Dansk Jødisk Museum er fra prototypen. Rosenborg Slot, Planetarium, Nationalmuseet og SMK har
 * tekst, åbningstider og tilgængelighed fra det rigtige produkt.
 *
 * - Afstandene og resten af indholdet er prototypens demoindhold, ikke kontrollerede oplysninger.
 * - Koordinaterne er rigtige og kommer fra OpenStreetMap.
 * - Det, vi mangler, er null. Skærmene viser en pladsholder i stedet.
 */

export type AttractionGroup = 'Familie og sjov' | 'Kunst og kultur'

export type Review = {
  name: string
  rating: number
  role: string
  /* Anmeldelserne fra 2024-prototypen har ingen dato. */
  date: string | null
  text: string
}

export type OpeningHours = { day: string; hours: string }[]

export type Attraction = {
  id: string
  name: string
  /* Det fulde navn, når name er en forkortelse. Søgningen finder begge. */
  fullName?: string
  /* Sektionen på listen. Den kan være en anden end kategorien, f.eks. ligger Planetarium (Museum) under Familie og sjov. */
  group: AttractionGroup
  category: string
  /* De kort, attraktionen er inkluderet i. */
  products: Product[]
  /* Bredde- og længdegrad (WGS 84). MapLibre bruger rækkefølgen [lng, lat]. */
  coordinates: { lat: number; lng: number }
  /* Fast demoafstand i meter, indtil appen kender brugerens placering. */
  distance: number
  access: { level: AccessLevel; label: string }
  /*
   * Det, vi ved, stedet har. Bruges af filtrene. Listen er ikke fuldstændig: det, der ikke står her, er ukendt.
   * Trinfrie steder har trinfri indgang. Elevatoren på Dansk Jødisk Museum er nævnt i anmeldelsen.
   */
  features: Feature[]
  /* Vi har kun det samlede niveau, så detaljerne mangler for alle seks. */
  accessDetails: { features: AccessFeature[]; source: string; lastChecked: string } | null
  /* Lille billede til listen og pins. */
  imageSrc: string
  /* Stort billede øverst på attraktionssiden. */
  heroSrc: string
  address: string | null
  /* Adressen uden https://. Kun domænet vises. */
  website: string | null
  food: string | null
  openingHours: OpeningHours | null
  about: { title: string; text: string | null }
  /*
   * Den første i items er den, der fremhæves på attraktionssiden. count er prototypens tal og kan være større end items.
   * Tivolis tekster er fra 2024-prototypen. Jonas og Oliver havde 2 stjerner, som ikke passede til deres tekst.
   */
  reviews: { score: number; count: number; items: [Review, ...Review[]] } | null
}

const stepFree = { level: 'success', label: 'Trinfri' } as const
const fewSteps = { level: 'warning', label: 'Få trin' } as const
const manySteps = { level: 'error', label: 'Mange trin' } as const

const days = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag']

/* Én tid pr. dag, fra mandag til søndag. */
function week(...hours: [string, string, string, string, string, string, string]): OpeningHours {
  return days.map((day, index) => ({ day, hours: hours[index] }))
}

export const attractions: Attraction[] = [
  {
    id: 'tivoli',
    name: 'Tivoli',
    group: 'Familie og sjov',
    category: 'Familie og sjov',
    products: ['discover', 'hop'],
    /* Hovedindgangen, Vesterbrogade 3 */
    coordinates: { lat: 55.674654, lng: 12.565659 },
    distance: 600,
    access: fewSteps,
    features: [],
    accessDetails: null,
    imageSrc: tivoli,
    heroSrc: tivoliHero,
    address: 'Vesterbrogade 3, 1630 København V',
    website: 'tivoli.dk',
    food: 'Mad og drikke',
    openingHours: week('11:00 - 22:00', '11:00 - 22:00', '11:00 - 22:00', '11:00 - 22:00', '11:00 - 23:00', '11:00 - 23:00', '11:00 - 22:00'),
    about: {
      title: 'Grundlagt i 1843',
      text: 'Tivoli er et overflødighedshorn af oplevelser, fra vilde forlystelser til gode middage og store koncerter, og et must for alle, der besøger København.',
    },
    reviews: {
      score: 3.5,
      count: 12,
      items: [
        {
          name: 'Mathilde',
          rating: 4,
          role: 'Kørestolsbruger',
          date: '3 uger siden',
          text: 'Som kørestolsbruger var min oplevelse god. Parken er generelt tilgængelig, og personalet var hjælpsomt. Dog kunne nogle områder være mere kørestolsvenlige. Alt i alt en dejlig oplevelse med plads til små forbedringer.',
        },
        {
          name: 'Emma Kristiansen',
          rating: 3,
          role: 'Gangbesværet',
          date: null,
          text: 'Tivoli er smukt, men som gangbesværet var det en blandet oplevelse. Nogle stier er lette at gå på, men flere områder er svære at nå, og der mangler siddepladser. Personalet var venligt, men tilgængeligheden kan forbedres.',
        },
        {
          name: 'Jonas Petersen',
          rating: 5,
          role: 'Lettere funktionsnedsat',
          date: null,
          text: 'Jeg er lettere funktionsnedsat og havde en fantastisk oplevelse. Parken er nem at komme rundt i, og personalet var meget hjælpsomt. En skøn dag med god tilgængelighed!',
        },
        {
          name: 'Sofie Andersen',
          rating: 3,
          role: 'Gangbesværet og kørestolsbruger',
          date: null,
          text: 'Som gangbesværet og kørestolsbruger havde vi en god oplevelse i Tivoli. Brede stier og ramper gjorde det nemt at komme rundt, og personalet var hjælpsomme. Nogle forlystelser krævede lidt ekstra planlægning, men alt i alt en dejlig dag med plads til forbedringer!',
        },
        {
          name: 'Oliver Hansen',
          rating: 5,
          role: 'Gangbesværet',
          date: null,
          text: 'Som gangbesværet havde jeg en fantastisk oplevelse i Tivoli! Der var brede stier, venligt personale og gode hvilepladser. Det var let at komme rundt, og jeg følte mig godt taget hånd om. En perfekt dag, som jeg gerne vil gentage!',
        },
      ],
    },
  },
  {
    id: 'planetarium',
    name: 'Planetarium',
    group: 'Familie og sjov',
    category: 'Museum',
    products: ['discover', 'hop'],
    coordinates: { lat: 55.674526, lng: 12.558195 },
    distance: 900,
    access: stepFree,
    features: ['step-free-entrance'],
    accessDetails: null,
    imageSrc: planetarium,
    heroSrc: planetariumHero,
    address: 'Gammel Kongevej 10, 1610 København V',
    website: 'planetarium.dk',
    food: null,
    openingHours: week('12:00 - 18:30', '09:30 - 20:00', '09:30 - 20:00', '09:30 - 20:30', '09:30 - 21:30', '09:30 - 20:30', '09:30 - 19:00'),
    about: {
      title: 'Planetarium',
      text: 'Fordyb dig i stjernehimlen – se filmforestillinger i Planetariums unikke Planetariekuppel, som har Europas største tiltede dome, et omsluttende lærred med knivskarp visualisering i 8K og et lydbillede uden sidestykke. Gå på opdagelse i udstillingen Kosmos og bliv klogere på Big Bang, og hvor vi kommer fra.',
    },
    reviews: null,
  },
  {
    id: 'dansk-joedisk-museum',
    name: 'Dansk Jødisk Museum',
    group: 'Kunst og kultur',
    category: 'Historie og royal',
    products: ['discover', 'hop'],
    coordinates: { lat: 55.674365, lng: 12.582303 },
    distance: 1400,
    access: stepFree,
    features: ['step-free-entrance', 'elevator'],
    accessDetails: null,
    imageSrc: danskJoediskMuseum,
    heroSrc: danskJoediskMuseumHero,
    address: 'Proviantpassagen 6',
    website: 'jewmus.dk',
    food: 'Café',
    openingHours: week('Lukket', 'Lukket', '11:00 - 17:00', '11:00 - 17:00', '11:00 - 17:00', '11:00 - 17:00', '11:00 - 17:00'),
    about: {
      title: 'Dansk Jødisk Museum',
      /* Fra prototypens pop-up. Teksten på attraktionssiden er afbrudt midt i en sætning i Figma. */
      text: 'Oplev alle facetter af dansk jødisk liv gennem 400 år: fra højborgerskab til arbejderklasse og fra ortodoks jødedom....',
    },
    reviews: {
      score: 4.9,
      count: 8,
      items: [
        {
          name: 'Anders',
          rating: 4,
          role: 'Barnevogn',
          date: '1 måned siden',
          text: 'Museet er indrettet godt hvis man har barnevogn med. Der er tilmed elevator til at bevæge sig imellem etager.....',
        },
      ],
    },
  },
  {
    id: 'nationalmuseet',
    name: 'Nationalmuseet',
    group: 'Kunst og kultur',
    category: 'Museum',
    products: ['discover', 'hop'],
    coordinates: { lat: 55.67471, lng: 12.574355 },
    distance: 1500,
    access: stepFree,
    features: ['step-free-entrance'],
    accessDetails: null,
    imageSrc: nationalmuseet,
    heroSrc: nationalmuseetHero,
    address: 'Prinsens Palæ, Ny Vestergade 10',
    website: 'nationalmuseet.dk',
    food: null,
    openingHours: week('Lukket', '10:00 - 17:00', '10:00 - 17:00', 'Lukket', 'Lukket', '10:00 - 17:00', '10:00 - 17:00'),
    about: {
      title: 'Nationalmuseet',
      text: 'Midt i hjertet af København ligger Nationalmuseet, stedet hvor fortidens fortællinger møder nutidens nysgerrighed. Her kan du gå på opdagelse i alt fra vikinger og middelalder til hverdagens Danmark og mærke, hvordan historien stadig former os i dag.',
    },
    reviews: null,
  },
  {
    id: 'rosenborg-slot',
    name: 'Rosenborg Slot',
    group: 'Kunst og kultur',
    category: 'Historie og royal',
    products: ['discover'],
    coordinates: { lat: 55.685694, lng: 12.57742 },
    distance: 1800,
    access: manySteps,
    features: [],
    accessDetails: null,
    imageSrc: rosenborgSlot,
    heroSrc: rosenborgSlotHero,
    address: 'Øster Voldgade 4A, 1350 København K',
    website: 'denkongeligesamling.dk/en/rosenborg-castle/',
    food: 'Café',
    openingHours: week('Lukket', '11:00 - 16:00', '11:00 - 16:00', '11:00 - 16:00', '11:00 - 16:00', '11:00 - 16:00', '11:00 - 16:00'),
    about: {
      title: 'Rosenborg Slot',
      text: 'Tag på slotsbesøg og udforsk nogle af Rigets største skatte. Christian 4. byggede Rosenborg for 400 år siden, og slottet dannede ramme om både hverdag og fest for kongen og hans store familie. I kælderen finder du kronjuvelerne og kongekronerne.',
    },
    reviews: null,
  },
  {
    id: 'smk',
    name: 'SMK',
    fullName: 'Statens Museum for Kunst',
    group: 'Kunst og kultur',
    category: 'Museum',
    products: ['discover'],
    coordinates: { lat: 55.688764, lng: 12.57837 },
    distance: 2000,
    access: stepFree,
    features: ['step-free-entrance'],
    accessDetails: null,
    imageSrc: smk,
    heroSrc: smkHero,
    address: 'Sølvgade 48-50, 1307 København K',
    website: 'smk.dk',
    food: null,
    openingHours: week('10:00 - 18:00', '10:00 - 18:00', '10:00 - 20:00', 'Lukket', 'Lukket', '10:00 - 18:00', '10:00 - 18:00'),
    about: {
      title: 'Statens Museum for Kunst',
      text: 'SMK ligger i hjertet af København og rummer mere end 700 års kunst og kunsthistorie, der udfolder sig gennem udstillinger, omvisninger i voksen- og børnehøjde, kreative værksteder, film, koncerter, art talks, performances og meget andet.',
    },
    reviews: null,
  },
]
