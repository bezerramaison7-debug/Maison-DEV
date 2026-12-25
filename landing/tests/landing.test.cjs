const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {plans, currency, planDetails, proposal, estimate} = require('../public/logic.js')
const read = name => fs.readFileSync(path.resolve(__dirname,'../public',name),'utf8')
const catalog = read('index.html')
const htmlFiles = ['index.html','basica.html','intermediaria.html','profissional.html']
for (const [id,name,cents,limit,rounds] of [
  ['basica','Básica',5990,3,1],
  ['intermediaria','Intermediária',11990,5,2],
  ['profissional','Profissional',21990,8,3]
]){
  test(name+' corresponde à oferta e à página de exemplo',()=>{
    assert.deepEqual(plans[id],[name,cents,limit,rounds])
    assert.ok(planDetails(id).includes('até '+limit+' seções'))
    assert.ok(planDetails(id).includes(rounds+' rodada'))
    const block=catalog.split('id="'+id+'"')[1].split('</article>')[0]
    assert.ok(block.includes(currency(cents).replace(/\s/g,' ')))
    assert.ok(block.includes('data-plan="'+id+'"'))
    assert.ok(block.includes('href="'+id+'.html"'))
    const demo=read(id+'.html')
    assert.ok(demo.includes('index.html#'+id))
    assert.ok(demo.includes('Dados fictícios'))
    assert.ok((demo.match(/<section\b/g)||[]).length<=limit)
  })
}
test('Formatação em reais',()=>assert.match(currency(5990),/^R\$\s59,90$/))
test('Mensagem inclui plano selecionado e valores normalizados',()=>{
  const text=proposal('profissional','  Oficina & Cia  ','  Estimativa online  ')
  assert.ok(text.includes('Profissional'))
  assert.ok(text.includes(currency(21990)))
  assert.ok(text.includes('Ramo: Oficina & Cia\nObjetivo: Estimativa online'))
})
test('Bloqueia dados vazios e plano inválido',()=>{
  assert.throws(()=>proposal('basica',' ','abc'))
  assert.throws(()=>proposal('basica','abc','\n '))
  assert.throws(()=>planDetails('__proto__'))
})
test('Todas as 18 combinações com e sem higienização',()=>{
  for(const [v,extra] of [['compacto',0],['sedan',3000],['suv',6000]]){
    for(const [s,base] of [['lavagem',9000],['polimento',35000],['protecao',58000]]){
      assert.equal(estimate(v,s,false),base+extra)
      assert.equal(estimate(v,s,true),base+extra+15000)
    }
  }
})
test('Bloqueia entradas fora das opções do simulador',()=>{
  assert.throws(()=>estimate('suv','__proto__',false))
  assert.throws(()=>estimate('constructor','lavagem',false))
  assert.throws(()=>estimate('sedan','polimento','false'))
})
test('Todos os links locais, fragmentos e recursos existem',()=>{
  for(const name of htmlFiles){
    const page=read(name)
    for(const [,url] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
      if(url.startsWith('https://')) continue
      const [file,fragment]=url.split('#')
      const dest=read(file||name)
      if(fragment) assert.ok(dest.includes('id="'+fragment+'"'),url)
    }
    assert.ok(page.includes('name="viewport"'))
    assert.ok(page.includes('content="noindex"') || name==='index.html')
    assert.ok(!page.includes(' action='))
  }
  for (const css of ['base.css','demo.css']){
    for(const [,file] of read(css).matchAll(/url\(([a-z]+\.webp)\)/g)){
      assert.equal(read(file).slice(0,4),'RIFF')
    }
  }
})
test('Metadados de compartilhamento e SEO do modelo profissional',()=>{
  const doc=read('profissional.html')
  for (const key of ['og:title','og:description','og:url','og:image','og:image:alt']) assert.ok(doc.includes('property="'+key+'"'))
  assert.ok(doc.includes('rel="canonical"'))
  assert.ok(doc.includes('name="description"'))
})
test('Ação de contato limitada ao portal e Instagram da marca e sem envio automático',()=>{
  for (const file of htmlFiles) for(const [,link] of read(file).matchAll(/<a [^>]*href="(https:\/\/[^"]+)"/g)){
    assert.ok(['https://www.instagram.com/maisondev.br/','https://maison-dev.bezerramaison7.chatgpt.site/#projetos'].includes(link))
  }
  assert.doesNotMatch(read('app.js'),/\b(?:XMLHttpRequest|fetch|sendBeacon|localStorage)\b/)
  assert.ok(read('app.js').includes('[SIMULAÇÃO]'))
})
test('Preço inicial e escopo da Básica na proposta',()=>{
  assert.ok(catalog.includes('<title>Landing pages a partir de R$ 59,90'))
  const message=proposal('basica','Padaria','Receber encomendas')
  assert.ok(message.includes(currency(5990)))
  assert.match(message,/modelo pronto.*WhatsApp/)
  assert.doesNotMatch(planDetails('intermediaria'),/modelo pronto/)
})
const {modelos,localizar}=require('../public/modelos.js')
test('15 segmentos com identificadores exclusivos e seleção segura',()=>{
  assert.equal(modelos.length,15)
  for(const key of ['ramo','id','marca','pedido'])assert.equal(new Set(modelos.map(m=>m[key])).size,15)
  assert.equal(localizar('__proto__'),undefined)
  assert.equal(localizar(null),undefined)
  assert.ok(catalog.includes('href="galeria.html"'))
})
for(const m of modelos)test('Modelo de '+m.ramo,()=>{
  assert.equal(localizar(m.id),m)
  assert.equal(read('fotos/'+m.id+'.webp').slice(0,4),'RIFF')
  assert.match(m.cor,/^#[a-f0-9]{6}$/)
  assert.equal(m.itens.length,3)
  for(const [name,price] of m.itens)assert.ok(name&&Number(price)>0)
  assert.ok(proposal('basica',m.ramo,m.marca).includes(currency(5990)))
})
