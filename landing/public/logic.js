'use strict'
const plans = Object.freeze({
  basica:['Básica',5990,3,1],
  intermediaria:['Intermediária',11990,5,2],
  profissional:['Profissional',21990,8,3]
})
const currency = cents=> (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
function planDetails(id){
  if(!Object.hasOwn(plans,id))throw new Error('Plano inválido')
  const [,price,sections,revisions]=plans[id]
  return currency(price)+' em pagamento único • até '+sections+' seções • '+revisions+(revisions===1?' rodada de ajustes':' rodadas de ajustes') + (id==='basica'?' • modelo pronto com textos e foto do cliente e botão para WhatsApp':'')
}
function proposal(id,business,objective){
  if(!business.trim()||!objective.trim())throw new Error('Preencha seu ramo e seu objetivo')
  return ['Olá, Maison DEV! Quero uma proposta para a landing page '+plans[id][0]+'.',planDetails(id),'Ramo: '+business.trim(),'Objetivo: '+objective.trim(),'Podem confirmar o escopo, o valor e o prazo?'].join('\n')
}
const vehicles = {compacto:['Compacto',0],sedan:['Sedã',3000],suv:['SUV',6000]}
const packages = {lavagem:['Lavagem técnica',9000],polimento:['Polimento',35000],protecao:['Proteção cerâmica',58000]}
function estimate(vehicle,service,interior){
  if(!Object.hasOwn(vehicles,vehicle)||!Object.hasOwn(packages,service)||typeof interior!=='boolean') throw new Error('Seleção inválida')
  return vehicles[vehicle][1]+packages[service][1]+(interior?15000:0)
}
if(typeof module!=='undefined')module.exports={plans,currency,planDetails,proposal,estimate}
