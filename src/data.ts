export const business = {
  name: 'DEE Landscaping And Lawn Care',
  phone: import.meta.env.VITE_PHONE || '', whatsapp: import.meta.env.VITE_WHATSAPP || '',
  email: import.meta.env.VITE_EMAIL || '', address: import.meta.env.VITE_ADDRESS || '',
  area: import.meta.env.VITE_SERVICE_AREA || '', hours: import.meta.env.VITE_HOURS || '',
  enquiries: import.meta.env.VITE_ENQUIRIES_ENABLED === 'true',
  turnstile: import.meta.env.VITE_TURNSTILE_SITE_KEY || '',
  origin: import.meta.env.VITE_SITE_URL || '',
};
export const photo = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
export const images = {
  hero: photo('photo-1642541744624-7a2a89545a32',2000),
  garden: photo('photo-1416879595882-3373a0480b5b'),
  lawn: photo('photo-1558904541-efa843a96f01'),
  path: photo('photo-1416331108676-a22ccb276e35'),
  flowers: photo('photo-1462275646964-a0e3386b89fa'),
  plants: photo('photo-1459411621453-7b03977f4bfc'),
  trees: photo('photo-1441974231531-c6227db76b6e'),
  outdoors: photo('photo-1416331108676-a22ccb276e35'),
};
export type Service = {slug: string; title: string; short: string; description: string; benefit: string; image: string; icon: string; items: string[]};
export const services: Service[] = [
  {slug:'landscaping', title:'Landscape design & installation', short:'A considered plan. A beautiful new perspective.',description:'Bring shape, texture and purpose to your outdoor space with a landscape designed around your property and the way you use it.',benefit:'A cohesive garden that connects your home or business to the outdoors.',image:images.lawn,icon:'Sprout',items:['Residential landscaping','Commercial landscaping','Garden design and planning','Landscape construction','Complete garden transformations','Front yard landscaping','Backyard landscaping','Modern garden installations','Decorative landscaping','Rock gardens','Flower garden installations','Landscape renovation','Outdoor space planning']},
  {slug:'lawn-care',title:'Lawn care & maintenance',short:'Healthy, green and beautifully kept.',description:'From a precise cut to seasonal lawn restoration, plan the right care for a lawn that looks and feels inviting.',benefit:'Consistent care, tidy edges and a healthier growing environment.',image:images.lawn,icon:'Scissors',items:['Lawn mowing','Grass cutting','Lawn edging','Lawn trimming','Lawn fertilisation','Lawn aeration','Lawn scarification and dethatching','Weed control','Lawn disease management','Lawn restoration','Lawn levelling','Seasonal lawn maintenance','Regular lawn maintenance programmes']},
  {slug:'garden-care',title:'Garden maintenance',short:'The little details make a thriving garden.',description:'Keep beds, borders and planting looking their best with practical garden care tailored to the season.',benefit:'An outdoor space you can enjoy, with a maintenance plan that fits your needs.',image:images.garden,icon:'Flower2',items:['Garden cleaning','Flower bed maintenance','Hedge trimming','Shrub pruning','Weed removal','Plant maintenance','Mulching','Soil preparation','Garden fertilisation','Seasonal planting','General garden maintenance','Scheduled garden care']},
  {slug:'trees-hedges',title:'Tree & hedge care',short:'Natural structure, carefully maintained.',description:'Give trees, shrubs and boundaries considered attention through pruning, shaping and routine maintenance. Specialist or hazardous removal is assessed separately and is not advertised here.',benefit:'Well-shaped boundaries and planting that complements the rest of your landscape.',image:images.trees,icon:'Trees',items:['Tree pruning','Tree trimming','Tree maintenance','Hedge cutting','Hedge shaping','Shrub removal','Branch removal','Tree planting','Garden boundary maintenance']},
  {slug:'irrigation',title:'Irrigation & watering systems',short:'Thoughtful watering. Healthier growth.',description:'Explore garden watering systems, repairs and upgrades selected for your planting, property and water needs.',benefit:'A practical approach to distributing water where your garden needs it.',image:images.plants,icon:'Droplets',items:['Garden irrigation installation','Lawn sprinkler systems','Drip irrigation','Automatic irrigation systems','Irrigation maintenance','Sprinkler repairs','Water-efficient garden irrigation','Irrigation system upgrades']},
  {slug:'paving',title:'Paving & outdoor improvements',short:'Create a path to a better outdoor space.',description:'Connect your garden with inviting pathways, defined borders and carefully chosen landscape features.',benefit:'More usable outdoor areas with structure, flow and a considered finish.',image:images.path,icon:'LayoutGrid',items:['Garden pathways','Outdoor paving','Decorative stone installations','Garden edging','Retaining walls','Outdoor landscaping features','Garden borders','Decorative gravel installations','Outdoor space improvements']},
  {slug:'planting',title:'Planting & garden installation',short:'New life, from the ground up.',description:'Build the foundations for a beautiful garden with soil preparation, lawn installation and thoughtful planting combinations.',benefit:'Colour, texture and seasonal interest suited to your outdoor vision.',image:images.flowers,icon:'Leaf',items:['Flower planting','Tree planting','Shrub planting','Lawn installation','Grass seeding','Instant lawn installation','Garden bed preparation','Indigenous plant installations','Decorative plant arrangements','Seasonal garden planting']},
  {slug:'commercial',title:'Commercial & institutional grounds',short:'Make the right first impression, every day.',description:'Coordinate landscaping and scheduled grounds care for workplaces, public spaces and managed properties.',benefit:'A clear scope of work and a maintenance schedule built around your operations.',image:images.outdoors,icon:'Building2',items:['Office park landscaping','Shopping centre landscaping','School grounds maintenance','Hospital and clinic landscaping','Hotel and lodge landscaping','Industrial property landscaping','Residential complex landscaping','Estate and property landscaping','Corporate garden maintenance','Scheduled commercial lawn care contracts']},
];
export const nav = [['/','Home'],['/about','About us'],['/services','Services'],['/projects','Our projects'],['/contact','Contact']] as const;
export const pages: Record<string, {title:string; description:string}> = {
  '/':{title:'Beautiful outdoor spaces',description:'Professional landscaping, lawn care and garden maintenance for homes, businesses and institutions.'},
  '/about':{title:'Rooted in care. Inspired by nature.',description:'Meet our approach to thoughtful landscaping, reliable garden care and beautiful outdoor environments.'},
  '/services':{title:'A little care. A world of difference.',description:'Explore landscape design, lawn care, garden maintenance, tree and hedge care, irrigation, planting and paving.'},
  '/projects':{title:'Find your outdoor inspiration.',description:'Explore demonstration landscapes, garden ideas and outdoor transformations. Company project photography is coming soon.'},
  '/residential':{title:'Make room for the outdoors.',description:'Garden design, lawn maintenance and thoughtful outdoor improvements for the place you call home.'},
  '/commercial':{title:'Great grounds. Lasting impressions.',description:'Landscaping and scheduled grounds maintenance for commercial, institutional and managed properties.'},
  '/contact':{title:'Let’s grow something beautiful.',description:'Tell us about your property, your plans and the care your outdoor space needs.'},
  '/quote':{title:'Your next chapter starts outside.',description:'Share your outdoor vision and request a tailored landscaping or maintenance proposal.'},
  '/privacy':{title:'Your information, handled with care.',description:'How information submitted through this website is used and protected.'},
};
export const process = [
  ['Initial consultation','Tell us about your needs, priorities and outdoor vision.'],['Site assessment','Review the garden, lawn and practical property requirements.'],['Planning & quotation','Agree a suitable scope of work and a tailored proposal.'],['Project preparation','Coordinate materials, equipment and scheduling.'],['Service delivery','Carry out the approved landscaping or maintenance work.'],['Final inspection','Review the completed work together and discuss ongoing care.'],
];
