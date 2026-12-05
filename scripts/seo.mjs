import {readFile,writeFile,mkdir} from 'node:fs/promises';
const origin=process.env.VITE_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:'');
const routes={
 '/':['Landscaping & Lawn Care','Professional landscaping, garden design and lawn care for residential and commercial outdoor spaces.'],
 '/about':['About DEE','Our approach to thoughtful landscaping, reliable garden care and beautiful outdoor environments.'],
 '/services':['Landscaping Services','Landscape design, lawn mowing, garden maintenance, tree and hedge care, irrigation, planting and paving.'],
 '/projects':['Garden Inspiration Gallery','Explore clearly labelled stock inspiration for residential gardens, commercial grounds and outdoor transformations.'],
 '/residential':['Residential Landscaping','Home garden design, lawn care, lawn installation and scheduled garden maintenance.'],
 '/commercial':['Commercial Landscaping','Landscaping and scheduled grounds maintenance for businesses, estates, schools and institutions.'],
 '/contact':['Contact DEE','Discuss your garden and property requirements with DEE Landscaping And Lawn Care.'],
 '/quote':['Request a Landscaping Quote','Prepare a tailored landscaping, lawn care or garden maintenance enquiry.'],
 '/privacy':['Privacy Notice','How information submitted through the DEE Landscaping website is used.']
};
const base=await readFile('dist/index.html','utf8');const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for(const [route,[title,description]] of Object.entries(routes)){
 const canonical=origin?`${origin}${route==='/'?'':route}`:'';
 const schema={ '@context':'https://schema.org','@type':'LocalBusiness',name:'DEE Landscaping And Lawn Care',description,...(origin?{url:origin}:{}),...(process.env.VITE_PHONE?{telephone:process.env.VITE_PHONE}:{}),...(process.env.VITE_EMAIL?{email:process.env.VITE_EMAIL}:{}),...(process.env.VITE_SERVICE_AREA?{areaServed:process.env.VITE_SERVICE_AREA}:{})};
 const extra=`${canonical?`<link rel="canonical" href="${escape(canonical)}"/><meta property="og:url" content="${escape(canonical)}"/>`:''}<meta property="og:image" content="https://images.unsplash.com/photo-1642541744624-7a2a89545a32?auto=format&amp;fit=crop&amp;w=1200&amp;h=630&amp;q=80"/><meta name="twitter:card" content="summary_large_image"/><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`;
 let html=base.replace(/<title>.*?<\/title>/,`<title>${escape(title)} | DEE Landscaping And Lawn Care</title>`).replace(/(<meta name="description" content=")[^"]*/,`$1${escape(description)}`).replace(/(<meta property="og:title" content=")[^"]*/,`$1${escape(title)} | DEE Landscaping And Lawn Care`).replace(/(<meta property="og:description" content=")[^"]*/,`$1${escape(description)}`).replace('</head>',extra+'</head>');
 if(route==='/')await writeFile('dist/index.html',html);else{await mkdir(`dist${route}`,{recursive:true});await writeFile(`dist${route}/index.html`,html)}
}
await writeFile('dist/404.html',base.replace(/<title>.*?<\/title>/,'<title>Page not found | DEE Landscaping</title>'));
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\n${origin?`Sitemap: ${origin}/sitemap.xml\n`:''}`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin?Object.keys(routes).map(route=>`<url><loc>${escape(origin+route)}</loc></url>`).join(''):''}</urlset>`);
console.log(`SEO files generated for ${Object.keys(routes).length} routes${origin?` at ${origin}`:' (set VITE_SITE_URL for canonical URLs and sitemap)'}`);
