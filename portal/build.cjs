const fs = require('node:fs')
const catalog = require('../catalog/products.json')
const items = catalog.filter(p=>p.status==='approved-demo').map(({id,name,priceCents,maintenanceCents})=>({id,name,priceCents,maintenanceCents}))
fs.writeFileSync(__dirname+'/dist/catalog.js','const catalog = '+JSON.stringify(items,null,2)+';\n')
