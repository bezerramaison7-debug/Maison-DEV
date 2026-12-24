const assert = require('node:assert/strict')
const fs = require('node:fs')
const test = require('node:test')
const src = file => fs.readFileSync(__dirname+'/dist/'+file,'utf8')
const items = JSON.parse(src('catalog.js').split(' = ')[1].trim().slice(0,-1))
const products = require('../catalog/products.json')
test('Apenas demos aprovadas e previstas na vitrine',()=>{
  assert.deepEqual(items.map(i=>i.id),['menufacil','vitrinezap','site-express'])
  for(const i of items){
    const p = products.find(x=>x.id===i.id)
    assert.equal(p.status,'approved-demo')
    assert.equal(i.priceCents,p.priceCents)
    assert.equal(i.maintenanceCents,p.maintenanceCents)
    assert.ok(!i.repository)
  }
})
test('Prévia sem número real e sem envio por padrão',()=>{
  assert.match(src('app.js'),/const phone = ''/)
  assert.match(src('index.html'),/id="send" hidden/)
})
test('Recursos das três vitrines disponíveis',()=>{
  for (const name of ['menu','auto','moda']) assert.equal(src(name+'.webp').slice(0,4),'RIFF')
})
