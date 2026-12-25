'use strict'
const el=id=>document.getElementById(id)
const put=(id,value)=>el(id).textContent=value
const current=localizar(new URLSearchParams(location.search).get('modelo'))
const pathFor=m=>'fotos/'+m.id+'.webp'
const styleFor=m=>['hamburgueria','barbearia','informatica','estetica-auto','acai'].includes(m.id)?'bold':m.grupo==='Comércio'||['cafeteria','confeitaria','manicure','yoga'].includes(m.id)?'soft':'warm'
function gallery(){
  const groups=['Todos',...new Set(modelos.map(m=>m.grupo))]
  for(const m of modelos){
    const card=document.createElement('a')
    card.href='galeria.html?modelo='+m.id
    card.className=styleFor(m)
    card.style.setProperty('--accent',m.cor)
    card.dataset.group=m.grupo
    card.innerHTML='<img alt="" loading="lazy"><div><small></small><strong></strong><span aria-hidden="true">↗</span></div>'
    card.querySelector('img').src=pathFor(m)
    card.querySelector('small').textContent=m.ramo
    card.querySelector('strong').textContent=m.marca
    el('grid').append(card)
  }
  for(const group of groups){
    const btn=document.createElement('button')
    btn.textContent=group
    btn.onclick=()=>{
      for(const b of el('filters').children)b.setAttribute('aria-pressed',String(b===btn))
      let count=0
      for(const card of el('grid').children){
        card.hidden=group!=='Todos'&&card.dataset.group!==group
        if(!card.hidden)count++
      }
      put('count',count+' modelos')
    }
    el('filters').append(btn)
  }
  el('filters').firstElementChild.click()
}
function show(m){
  el('library').hidden=true
  el('example').hidden=false
  document.title=m.marca+' · '+m.ramo+' | Maison DEV'
  el('sample').className=styleFor(m)
  put('sector',m.ramo)
  put('headline',m.titulo)
  put('about',m.descricao)
  put('hours',m.horario)
  put('label',m.grupo==='Comida'?'Cardápio':m.grupo==='Comércio'?'Seleção da loja':'Opções e valores')
  for(const [name,value] of m.itens){
    const item=document.createElement('div')
    item.textContent=name
    const price=document.createElement('b')
    price.textContent='R$ '+value
    item.append(price)
    el('items').append(item)
  }
  const name=()=>el('brand').value.trim()||m.marca
  const update=()=>{
    put('name',name())
    const color=el('color').value
    const rgb=color.slice(1).match(/../g).map(hex=>Number.parseInt(hex,16)/255)
    const [r,g,b]=rgb.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    const style=el('sample').style
    style.setProperty('--accent',color)
    style.setProperty('--contrast',.2126*r+.7152*g+.0722*b>.179?'#000':'#fff')
  }
  let preview
  function restoreImage(){
    if(preview)URL.revokeObjectURL(preview)
    preview=null
    el('picture').src=pathFor(m)
    el('photo').value=''
  }
  function reset(){
    el('brand').value=m.marca
    el('color').value=m.cor
    put('error','')
    restoreImage()
    update()
  }
  el('brand').oninput=el('color').oninput=update
  el('reset').onclick=reset
  el('photo').onchange=()=>{
    const file=el('photo').files[0]
    if(!file)return
    restoreImage()
    if(file.size>5000000||!['image/png','image/webp','image/jpeg'].includes(file.type)){
      put('error','Selecione uma imagem JPG, PNG ou WebP de até 5 MB.')
      return
    }
    put('error','')
    preview=URL.createObjectURL(file)
    el('picture').src=preview
  }
  el('picture').onerror=()=>{
    if(preview){restoreImage();put('error','Não foi possível abrir a foto. Tente outra imagem.')}
  }
  const dialog=document.querySelector('dialog')
  el('simulate').onclick=()=>{
    dialog.querySelector('pre').textContent='Olá, '+name()+'! '+m.pedido
    dialog.showModal()
  }
  el('done').onclick=document.querySelector('.close').onclick=()=>dialog.close()
  el('choose').href='index.html?modelo='+m.id
  reset()
}
if(current)show(current)
else gallery()
