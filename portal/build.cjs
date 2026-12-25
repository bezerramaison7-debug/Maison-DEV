const fs = require('node:fs')
const catalog = require('../catalog/products.json')
const items = catalog.filter(p=>['approved-demo','existing'].includes(p.status)).map(({id,name,priceCents,maintenanceCents,plans})=>({id,name,priceCents,maintenanceCents,plans}))
fs.writeFileSync(__dirname+'/dist/catalog.js','const catalog = '+JSON.stringify(items,null,2)+';\n')
