'use strict'
const $=s=>document.querySelector(s)
const popup=$('dialog')
function openPreview(text){
  $('pre').textContent=text
  popup.showModal()
  $('pre').focus()
}
if(popup){
  $('.close').onclick=()=>popup.close()
  popup.onclose=()=>{
    $('[role="status"]').textContent=''
    $('pre').textContent=''
    $('#brief')?.reset()
  }
  $('#copy').onclick=async()=>{
    const status=$('[role="status"]')
    try{
      await navigator.clipboard.writeText($('pre').textContent)
      status.textContent='Mensagem copiada. Nada foi enviado.'
    }catch{
      const selection=window.getSelection()
      const range=document.createRange()
      range.selectNodeContents($('pre'))
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent='Use a opção Copiar no texto selecionado.'
    }
  }
}
document.querySelectorAll('textarea,input[type=text]').forEach(field=>{
  field.oninput=()=>field.setCustomValidity(field.value&&!field.value.trim()?'Informe um texto.':'')
})
const form=$('#brief')
if(form){
  const {plan,business,objective}=form.elements
  const refresh=()=>$('.value').textContent=planDetails(plan.value)
  const edit=()=>{
    form.hidden=false
    $('#review').hidden=true
    $('[role="status"]').textContent=''
    $('pre').textContent=''
    refresh()
  }
  plan.onchange=refresh
  $('#edit').onclick=()=>{edit();business.focus()}
  document.querySelectorAll('[data-plan]').forEach(button=>{
    button.onclick=()=>{
      plan.value=button.dataset.plan
      objective.setCustomValidity('')
      edit()
      popup.showModal()
      business.focus()
    }
  })
  const selected=localizar(new URLSearchParams(location.search).get("modelo"))
  if(selected){
    document.querySelector("[data-plan=basica]").click()
    business.value=selected.ramo
    objective.value="Quero adaptar o modelo "+selected.marca+" ao meu negócio."
    objective.focus()
  }
  form.onsubmit=e=>{
    e.preventDefault()
    if(!objective.value.trim()){objective.setCustomValidity('Descreva o objetivo.');objective.reportValidity();return}
    $('pre').textContent=proposal(plan.value,business.value,objective.value)
    form.hidden=true
    $('#review').hidden=false
    $('#copy').focus()
  }
}
const title='[SIMULAÇÃO]\n'
if($('#contact'))$('#contact').onclick=()=>openPreview(title+'Olá, Alva! Gostaria de saber quais horários estão disponíveis para uma sessão de manicure.')
const consultation=$('#consultation')
if(consultation)consultation.onsubmit=e=>{
  e.preventDefault()
  const {occasion,preference,notes}=consultation.elements
  openPreview(title+'Olá, Sola! Tenho interesse na consultoria de estilo.\nObjetivo: '+occasion.value+'\nPeríodo: '+preference.value+(notes.value.trim()?'\nDetalhes: '+notes.value.trim():'')+'\nPodem confirmar a disponibilidade?')
}
const simulator=$('#simulator')
if(simulator){
  const {vehicle,service,interior}=simulator.elements
  function calculate(){
    const result=currency(estimate(vehicle.value,service.value,interior.checked))
    $('#total').textContent=result
    return result
  }
  simulator.onchange=calculate
  calculate()
  simulator.onsubmit=e=>{
    e.preventDefault()
    openPreview(title+'Olá, Axis! Quero confirmar uma estimativa.\nVeículo: '+vehicles[vehicle.value][0]+'\nServiço: '+packages[service.value][0]+(interior.checked?' + higienização interna':'')+'\nEstimativa: '+calculate()+'\nPodem confirmar o preço após a avaliação?')
  }
}
