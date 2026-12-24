'use strict'
const phone = '' // Apenas número comercial autorizado, com DDI e DDD.
const live = /^55[1-9]\d{9,10}$/.test(phone)
const models = {
  menufacil:['menu','Cardápio digital com até 20 itens, um estilo, um WhatsApp e uma rodada de ajustes.','menufacil'],
  vitrinezap:['moda','Catálogo para lojas de moda. Seus clientes escolhem as peças e preparam o pedido pelo WhatsApp.','vitrinezap'],
  'site-express':['auto','Site de serviços com pedido de orçamento. Veja modelos de estética automotiva, unhas e assistência técnica.','site-express']
}
const money = cents => (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const $ = s => document.querySelector(s)
const picker = $('#product'), modal = $('dialog'), form = $('form'), support = $('#support')
const brief = $('#brief'), business = $('#business'), review = $('#review')
const selected = () => catalog.find(p=>p.id===picker.value)
for(const p of catalog){
  if(p.id==='orcafacil'){
    $('#desktopPrice').textContent='A partir de '+money(p.priceCents)
    picker.add(new Option(p.name,p.id))
    continue
  }
  if(!Object.hasOwn(models,p.id)) continue
  const [image,desc,slug] = models[p.id]
  const card = document.createElement('article')
  card.id=p.id
  card.innerHTML = '<img alt=""><h3></h3><p></p><div></div><div class="actions"><a target="_blank" rel="noopener noreferrer">Ver demo ↗</a><button>Solicitar</button></div>'
  card.querySelector('img').src = image+'.webp'
  card.querySelector('h3').textContent = p.name
  card.querySelector('p').textContent = desc
  card.querySelector('div').append('A partir de ')
  const price = document.createElement('strong')
  price.textContent = money(p.priceCents)
  card.querySelector('div').append(price)
  card.querySelector('a').href = 'https://'+slug+'-maison-dev.bezerramaison7.chatgpt.site'
  card.querySelector('a').setAttribute('aria-label','Ver demo de '+p.name+' em nova aba')
  card.querySelector('button').dataset.id = p.id
  card.querySelector('button').setAttribute('aria-label','Solicitar '+p.name)
  $('#list').append(card)
  picker.add(new Option(p.name,p.id))
}
picker.add(new Option('Projeto personalizado','custom'))
if(live) $('#notice').textContent='Revise antes de abrir o WhatsApp. O envio é feito por você.'
const examples={
  orcafacil:'Ex. Quero criar orçamentos de pintura no Windows 11.',
  menufacil:'Ex. Um cardápio para 15 produtos com retirada no balcão.',
  vitrinezap:'Ex. Uma loja com 12 peças e opções de tamanho.',
  'site-express':'Ex. Quero mostrar serviços e horários do meu estúdio.'
}
function update(){
  const p=selected()
  $('#optional').hidden=!p?.maintenanceCents
  if(!p?.maintenanceCents) support.checked=false
  brief.placeholder=examples[picker.value] || 'Descreva seu projeto e como ele deve funcionar.'
  $('#cost').textContent = !p ? 'Valor sob orçamento.' :
    'Pagamento único a partir de '+money(p.priceCents)+(support.checked?' + '+money(p.maintenanceCents)+'/mês de manutenção.':'. Sem mensalidade.')
}
function edit(){
  form.hidden=false
  review.hidden=true
  $('#send').removeAttribute('href')
  $('pre').textContent=''
  $('[role=status]').textContent=''
  update()
}
document.querySelectorAll('[data-id]').forEach(btn=>btn.onclick=()=>{
  picker.value=btn.dataset.id
  edit()
  modal.showModal()
  picker.focus()
})
$('.close').onclick=()=>modal.close()
modal.onclose=()=>{
  form.reset()
  brief.setCustomValidity('')
  edit()
}
support.onchange=update
picker.onchange=()=>{support.checked=false;update()}
brief.oninput=()=>brief.setCustomValidity('')
$('#edit').onclick=()=>{edit();brief.focus()}
form.onsubmit=e=>{
  e.preventDefault()
  if(!brief.value.trim()){
    brief.setCustomValidity('Descreva seu projeto.')
    brief.reportValidity()
    return
  }
  update()
  const message = [live?'':'[SIMULAÇÃO]', 'Olá, Maison DEV! Gostaria de uma proposta para '+picker.selectedOptions[0].text+'.','Negócio: '+business.value.trim(),brief.value.trim(),'Referência: '+$('#cost').textContent,'Podem confirmar o escopo, o preço e o prazo?'].filter(Boolean).join('\n')
  $('pre').textContent=message
  form.hidden=true
  review.hidden=false
  $('#send').hidden=!live
  if(live) $('#send').href='https://wa.me/'+phone+'?text='+encodeURIComponent(message)
  $('#copy').focus()
}
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('pre').textContent)
    $('[role=status]').textContent='Solicitação copiada. Nenhuma mensagem foi enviada.'
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('pre'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('[role=status]').textContent='Use a opção Copiar no texto selecionado.'
  }
}
const screens=[
  ['editor','Editor do OrçaFácil com três itens e total de R$ 4.158,38','Confira os itens e descontos antes de gerar o PDF.'],
  ['historico','Histórico de orçamentos com valores, validade e situação','Pesquise por cliente, número ou item e acompanhe as aprovações.'],
  ['confirmar','Confirmação manual do envio com opções Ainda não e Sim, já enviei','O orçamento só muda para enviado depois da sua confirmação.']
]
const switches=document.querySelectorAll('.screens button')
switches.forEach((button,i)=>button.onclick=()=>{
  const [file,alt,caption]=screens[i]
  switches.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  $('#zoom img').alt=alt
  $('#zoom img').src=$('#zoom').href=$('#expand').href=file+'.webp'
  $('#caption').textContent=caption
})
if(catalog.some(item=>'#'+item.id===location.hash)){
  document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
