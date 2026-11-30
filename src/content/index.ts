/** Site content: services, catalogue packages, projects and FAQs. */

export type Service = {
  slug: string
  name: string
  photo: string | null
  alt: string
  body: string
  points: string[]
}

export const services: Service[] = [
  {
    slug: 'electrical-design',
    name: 'Electrical design',
    photo: null,
    alt: '',
    body: 'Load studies, single-line diagrams and drawings ready for approval, for homes, commercial buildings and estates. Every system we build starts on paper.',
    points: ['Load assessments and demand calculations', 'Single-line diagrams and layout drawings', 'Cable and protection sizing', 'Drawings ready for approval'],
  },
  {
    slug: 'solar-installation',
    name: 'Solar installation',
    photo: 'roof-install',
    alt: 'Ziegtech technicians installing solar panels on a rooftop',
    body: 'Grid-tied, hybrid and off-grid solar systems, sized to your load and your roof, installed and commissioned by our team.',
    points: ['Grid-tied, hybrid and off-grid systems', 'Roof assessment and panel layout', 'Inverter and protection installation', 'Testing and commissioning'],
  },
  {
    slug: 'battery-storage',
    name: 'Battery storage (BESS)',
    photo: 'bess',
    alt: 'Hybrid inverter and battery bank installed on a wall',
    body: 'Hybrid inverters and battery banks that keep you running through outages and at night, with clean, labelled installations.',
    points: ['Batteries sized to your backup needs', 'Hybrid inverter integration', 'Backup for critical loads', 'Clean, labelled installations'],
  },
  {
    slug: 'mounting-structures',
    name: 'Mounting structures & carports',
    photo: 'mounting',
    alt: 'Raised steel solar mounting structure',
    body: 'Raised steel frames, ground mounts and solar carports for when the roof is not enough, or when you want shade and power in one.',
    points: ['Raised steel frames', 'Ground-mounted arrays', 'Solar carports', 'Structures made for your site'],
  },
  {
    slug: 'solar-water-heating',
    name: 'Solar water heating',
    photo: 'water-heating',
    alt: 'Evacuated tube solar water heater on a rooftop',
    body: 'Solar water heaters sized to your household or facility. Hot water from the sun and a lower electricity bill.',
    points: ['Systems sized to your hot water use', 'Roof or stand mounting', 'Plumbing connection', 'Handover and care guide'],
  },
  {
    slug: 'electrical-wiring',
    name: 'Electrical wiring & repairs',
    photo: 'wiring',
    alt: 'Electrician testing a distribution board',
    body: 'New wiring, distribution boards, earthing, fault finding and repairs for homes, offices and commercial sites.',
    points: ['New wiring and rewiring', 'Distribution boards', 'Earthing and protection', 'Fault finding and repairs'],
  },
]

export type Package = {
  name: string
  photo: string
  featured?: boolean
  for: string
  items: string[]
  service: string
}

export const packages: Package[] = [
  {
    name: 'Home power',
    photo: 'roof-install',
    for: 'For households that want lower bills and backup during outages.',
    items: ['Solar panels sized to your home', 'Hybrid inverter', 'Battery backup', 'Wiring, installation & commissioning'],
    service: 'Solar installation',
  },
  {
    name: 'Business & institutions',
    photo: 'mounting',
    featured: true,
    for: 'For shops, offices, schools and estates with daytime loads.',
    items: ['Rooftop or carport mounting', 'Commercial inverters', 'Scalable battery storage', 'Electrical design & documentation', 'Aftercare & support'],
    service: 'Solar installation',
  },
  {
    name: 'Solar hot water',
    photo: 'water-heating',
    for: 'For homes, guest houses and facilities that use a lot of hot water.',
    items: ['Solar water heater sized to your use', 'Roof or stand mounting', 'Plumbing connection', 'Handover & care guide'],
    service: 'Solar water heating',
  },
]

export type Project = { name: string; meta: string; photo: string; alt: string }

export const projects: Project[] = [
  { name: 'Rooftop solar installation', meta: 'Panel mounting on a pitched roof · Solar installation', photo: 'roof-install', alt: 'Technicians fixing solar panels to a red roof' },
  { name: 'Raised solar structure', meta: 'Steel mounting frame · Mounting structures', photo: 'mounting', alt: 'Steel solar mounting frame over a building' },
  { name: 'Hybrid inverter & battery bank', meta: 'Backup power · Energy storage', photo: 'bess', alt: 'Inverter and batteries installed against a feature wall' },
  { name: 'Rooftop solar water heater', meta: 'Evacuated tube system · Water heating', photo: 'water-heating', alt: 'Solar water heater installed on a flat roof' },
]

export const faqs: [string, string][] = [
  ["Why don't you list prices?", 'Every site is different: your loads, roof, backup needs and location all change what the right system is. We price each job after we understand your site, so you only pay for what you need.'],
  ['What is included in a solar installation?', 'Design, equipment, mounting, wiring, testing, commissioning and a handover. Your quote lists every item line by line.'],
  ['How long does an installation take?', 'It depends on the size of the system. Your quote includes a timeline, and we confirm dates before we start.'],
  ['Will solar work on cloudy days or at night?', 'Panels still produce power on cloudy days, just less. With batteries, you keep power at night and during outages.'],
  ['What documents do I get at the end?', 'You get a documented handover: what was installed, how it is connected, and the warranty details for your equipment and our work.'],
  ['Can I send photos of my site?', 'Yes. Photos of your roof, meter and distribution board help us prepare your quote faster. Send them on WhatsApp after you submit the form.'],
]

export const quoteSteps = [
  { title: 'Send your request', body: 'Use the form or WhatsApp. Tell us what you need and where. Photos of your roof or DB board help.' },
  { title: 'We assess your site', body: 'We check your loads, roof or ground space and existing wiring, on site or from your photos.' },
  { title: 'You get an itemised quote', body: 'Equipment, labour, timeline and warranty, line by line. No surprises later.' },
  { title: 'We build and hand over', body: 'Installation, testing and a documented handover so you know exactly what you have.' },
]

export const benefits = [
  { title: 'Lower energy bills', body: 'Generate your own power and buy less from the grid every month.', photo: 'mounting', alt: 'Solar panels on a steel mounting structure under a blue sky' },
  { title: 'Power through outages', body: 'Battery backup keeps lights, fridges and tills running when the grid goes down.', photo: 'bess', alt: 'Wall-mounted hybrid inverter with battery storage units' },
  { title: 'Long-term value', body: 'Clean energy, quality equipment and a local team that documents and stands behind every job.', photo: 'valley', alt: 'Sunlight over green hills' },
]

export const propertyTypes = ['Home', 'Business', 'School / institution', 'Farm', 'Other']
export const contactPreferences = ['WhatsApp', 'Phone call', 'Email']
