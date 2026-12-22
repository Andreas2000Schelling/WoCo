import type { AccessLevel } from '../components/AccessBadge/AccessBadge'
import type { Product } from '../components/ProductSwitch/ProductSwitch'
import danskJoediskMuseum from '../assets/attractions/dansk-joedisk-museum.jpg'
import kongensHave from '../assets/attractions/kongens-have.jpg'
import nationalmuseet from '../assets/attractions/nationalmuseet.jpg'
import nyhavn from '../assets/attractions/nyhavn.jpg'
import tivoli from '../assets/attractions/tivoli.jpg'

/*
 * De seks attraktioner fra prototypen.
 *
 * - Tekst, afstande, anmeldelser og tilgængelighed er prototypens demoindhold, ikke kontrollerede oplysninger.
 * - Koordinaterne er rigtige og kommer fra OpenStreetMap.
 * - Tekst, som prototypen ikke har, er PLACEHOLDER. Data med struktur (anmeldelser), som mangler, er null.
 */

export const PLACEHOLDER = 'Pladsholder: indhold mangler'

export type AttractionGroup = 'Familie og sjov' | 'Kunst og kultur'

export type Review = {
  name: string
  rating: number
  role: string
  date: string
  text: string
}

export type Attraction = {
  id: string
  name: string
  /* Sektionen på listen. Den kan være en anden end kategorien, f.eks. ligger Nyhavn (Byliv) under Familie og sjov. */
  group: AttractionGroup
  category: string
  /* De kort, attraktionen er inkluderet i. */
  products: Product[]
  /* Bredde- og længdegrad (WGS 84). MapLibre bruger rækkefølgen [lng, lat]. */
  coordinates: { lat: number; lng: number }
  /* Fast demoafstand i meter, indtil appen kender brugerens placering. */
  distance: number
  access: { level: AccessLevel; label: string }
  imageSrc: string
  address: string
  website: string
  food: string
  openingHours: string
  about: { title: string; text: string }
  reviews: { score: number; count: number; highlight: Review } | null
}

const stepFree = { level: 'success', label: 'Trinfri' } as const
const fewSteps = { level: 'warning', label: 'Få trin' } as const
const manySteps = { level: 'error', label: 'Mange trin' } as const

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
    imageSrc: tivoli,
    address: 'Vesterbrogade 3, 1630 København V',
    website: 'tivoli.dk',
    food: 'Mad og drikke',
    openingHours: PLACEHOLDER,
    about: {
      title: 'Grundlagt i 1843',
      text: 'Tivoli er et overflødighedshorn af oplevelser, fra vilde forlystelser til gode middage og store koncerter, og et must for alle, der besøger København.',
    },
    reviews: {
      score: 3.5,
      count: 12,
      highlight: {
        name: 'Mathilde',
        rating: 4,
        role: 'Kørestolsbruger',
        date: '3 uger siden',
        text: 'Som kørestolsbruger var min oplevelse god. Parken er generelt tilgængelig, og personalet var hjælpsomt.....',
      },
    },
  },
  {
    id: 'nyhavn',
    name: 'Nyhavn',
    group: 'Familie og sjov',
    category: 'Byliv',
    products: ['discover', 'hop'],
    coordinates: { lat: 55.679736, lng: 12.590886 },
    distance: 900,
    access: fewSteps,
    imageSrc: nyhavn,
    address: PLACEHOLDER,
    website: PLACEHOLDER,
    food: PLACEHOLDER,
    openingHours: PLACEHOLDER,
    about: { title: 'Nyhavn', text: PLACEHOLDER },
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
    imageSrc: danskJoediskMuseum,
    address: 'Proviantpassagen 6',
    website: 'jewmus.dk',
    food: 'Café',
    openingHours: PLACEHOLDER,
    about: {
      title: 'Dansk Jødisk Museum',
      /* Fra prototypens pop-up. Teksten på attraktionssiden er afbrudt midt i en sætning i Figma. */
      text: 'Oplev alle facetter af dansk jødisk liv gennem 400 år: fra højborgerskab til arbejderklasse og fra ortodoks jødedom....',
    },
    reviews: {
      score: 4.9,
      count: 8,
      highlight: {
        name: 'Anders',
        rating: 4,
        role: 'Barnevogn',
        date: '1 måned siden',
        text: 'Museet er indrettet godt hvis man har barnevogn med. Der er tilmed elevator til at bevæge sig imellem etager.....',
      },
    },
  },
  {
    id: 'nationalmuseet',
    name: 'Nationalmuseet',
    group: 'Kunst og kultur',
    category: 'Kultur og historie',
    products: ['discover', 'hop'],
    coordinates: { lat: 55.67471, lng: 12.574355 },
    distance: 1500,
    access: manySteps,
    imageSrc: nationalmuseet,
    address: PLACEHOLDER,
    website: PLACEHOLDER,
    food: PLACEHOLDER,
    openingHours: PLACEHOLDER,
    about: { title: 'Nationalmuseet', text: PLACEHOLDER },
    reviews: null,
  },
  {
    id: 'kongens-have',
    name: 'Kongens Have',
    group: 'Kunst og kultur',
    category: 'Natur',
    products: ['discover'],
    coordinates: { lat: 55.685078, lng: 12.579981 },
    distance: 1800,
    access: stepFree,
    imageSrc: kongensHave,
    address: PLACEHOLDER,
    website: PLACEHOLDER,
    food: PLACEHOLDER,
    openingHours: PLACEHOLDER,
    about: { title: 'Kongens Have', text: PLACEHOLDER },
    reviews: null,
  },
  {
    id: 'overgaden',
    name: 'O – Overgaden',
    group: 'Kunst og kultur',
    category: 'Kunst og design',
    products: ['discover'],
    /* Overgaden Neden Vandet 17 */
    coordinates: { lat: 55.672432, lng: 12.59012 },
    distance: 2000,
    access: stepFree,
    /* Pladsholder: prototypen genbruger billedet af Kongens Have. */
    imageSrc: kongensHave,
    address: PLACEHOLDER,
    website: PLACEHOLDER,
    food: PLACEHOLDER,
    openingHours: PLACEHOLDER,
    about: { title: 'O – Overgaden', text: PLACEHOLDER },
    reviews: null,
  },
]
