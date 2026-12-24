(() => {
  "use strict";
  const cfg = window.MENU_CONFIG;
  const $ = id => document.getElementById(id);
  const money = cents => new Intl.NumberFormat("pt-BR", {style:"currency", currency:"BRL"}).format(cents/100);
  const normalize = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  const items = cfg.products.filter(p => p.available && Number.isSafeInteger(p.priceCents) && p.priceCents >= 0);
  const byId = new Map(items.map(p => [p.id,p]));
  const storageKey = "menufacil-cart-v1:" + cfg.name;
  let cart = new Map(), category = "all";
  function restore(){
    try {
      const raw=JSON.parse(localStorage.getItem(storageKey)||"[]");
      if(Array.isArray(raw)) for(const pair of raw) if(Array.isArray(pair) && byId.has(pair[0]) && Number.isInteger(pair[1]) && pair[1]>0 && pair[1]<=99) cart.set(pair[0],pair[1]);
    } catch {/* local storage may be disabled */}
  }
  function persist(){try{localStorage.setItem(storageKey, JSON.stringify([...cart]))}catch{}}
  function el(tag,cls,content){const node=document.createElement(tag); if(cls)node.className=cls;if(content!==undefined)node.textContent=content;return node;}
  function button(cls,label,onClick,aria){const node=el("button",cls,label); node.type="button";node.addEventListener("click",onClick);if(aria)node.setAttribute("aria-label",aria);return node;}
  function total(){return [...cart].reduce((acc,[id,qty])=>acc+byId.get(id).priceCents*qty,0)}
  function count(){return [...cart.values()].reduce((a,b)=>a+b,0)}
  function change(id,delta){
    if(!byId.has(id))return;
    const qty=Math.min(99,Math.max(0,(cart.get(id)||0)+delta));
    if(qty===0)cart.delete(id);else cart.set(id,qty);persist();renderCart();
  }
  function renderCategories(){
    $("categoryList").replaceChildren();
    for(const c of [{id:"all",name:"Todos"},...cfg.categories]){
      const b=button("category",c.name,()=>{category=c.id;renderCategories();renderProducts();$("categoryList").querySelector('[aria-pressed="true"]')?.focus()});
      b.setAttribute("aria-pressed",String(category===c.id));$("categoryList").append(b);
    }
  }
  function renderProducts(){
    const q=normalize($("search").value);
    const filtered=items.filter(p=>(category==="all"||p.category===category)&&normalize(p.name+" "+p.description).includes(q));
    $("resultCount").textContent=filtered.length+" "+(filtered.length===1?"opção":"opções");
    $("productList").replaceChildren();
    if(!filtered.length){$("productList").append(el("div","empty","Nenhum item encontrado. Experimente outra categoria ou busca."));return;}
    for(const p of filtered){
      const article=el("article","product");
      const photo=el("div","product-photo food-photo p"+(Number.isInteger(p.photo)?Math.max(0,Math.min(5,p.photo)):0));
      // Opcional: foto fornecida pelo cliente, hospedada junto ao cardápio.
      if(typeof p.image==="string" && /^(https:\/\/|\.\/|images\/)/.test(p.image)){const img=el("img");img.src=p.image;img.alt=p.name;img.loading="lazy";img.style.cssText="width:100%;height:100%;object-fit:cover;display:block";photo.append(img);}
      else {photo.setAttribute("role","img");photo.setAttribute("aria-label",p.name);}
      if(p.featured)photo.append(el("span","featured","Destaque"));
      const info=el("div","product-info"), bottom=el("div","product-bottom");
      info.append(el("h3","",p.name),el("p","description",p.description));
      bottom.append(el("span","price",money(p.priceCents)),button("add","+ Adicionar",()=>change(p.id,1),"Adicionar "+p.name));
      info.append(bottom);article.append(photo,info);$("productList").append(article);
    }
  }
  function renderCart(){
    $("cartCount").textContent=count();$("mobileCount").textContent=count();$("subtotal").textContent=money(total());$("mobileTotal").textContent=money(total());
    $("cartSubtitle").textContent=count()?count()+" "+(count()===1?"item":"itens"):"Seu pedido começa aqui";
    $("checkout").disabled=!count();$("clearCart").disabled=!count();$("mobileCart").hidden=!count();$("cartLines").replaceChildren();
    if(!count()){$("cartLines").append(el("p","cart-empty","Adicione os itens do cardápio para montar seu pedido."));return;}
    for(const [id,qty] of cart){
      const p=byId.get(id),line=el("div","cart-line"),top=el("div","line-top"),bottom=el("div","line-bottom"),quantity=el("div","quantity");
      top.append(el("strong","",p.name),el("strong","",money(p.priceCents*qty)));
      quantity.append(button("","−",()=>change(id,-1),"Diminuir "+p.name),el("span","",qty),button("","+",()=>change(id,1),"Aumentar "+p.name));
      bottom.append(quantity,el("span","muted",money(p.priceCents)+" cada"));line.append(top,bottom);$("cartLines").append(line);
    }
  }
  function jumpCart(){$("cart").scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
  function validPhone(){return typeof cfg.whatsapp==="string" && /^\d{10,15}$/.test(cfg.whatsapp);}
  function updateDelivery(){
    const delivery=$("fulfillment").value==="Entrega";
    $("addressLabel").hidden=!delivery;
    $("orderForm").elements.address.required=delivery;
    $("deliveryNote").textContent=delivery?(cfg.deliveryFeeConfirmed?"Taxa de entrega: "+money(cfg.deliveryFeeCents)+". Total: "+money(total()+cfg.deliveryFeeCents):"Taxa de entrega a confirmar com o estabelecimento."):"Retirada no estabelecimento.";
    $("messageSection").hidden=true;
  }
  function buildMessage(data){
    const fulfillment=String(data.get("fulfillment")||"");
    const lines=["Olá! Gostaria de fazer um pedido no "+cfg.name+":","",...Array.from(cart,([id,qty])=>qty+"x "+byId.get(id).name+" — "+money(byId.get(id).priceCents*qty)),"","Subtotal: "+money(total()),"Recebimento: "+fulfillment];
    if(fulfillment==="Entrega"){
      lines.push("Endereço: "+String(data.get("address")||"").trim());
      lines.push(cfg.deliveryFeeConfirmed?"Entrega: "+money(cfg.deliveryFeeCents)+"\nTotal: "+money(total()+cfg.deliveryFeeCents):"Taxa de entrega: a combinar.");
    }
    const name=String(data.get("customer")||"").trim(),notes=String(data.get("notes")||"").trim();
    if(name)lines.push("Nome: "+name);
    lines.push("Pagamento: "+String(data.get("payment")||""));
    if(notes)lines.push("Observações: "+notes);
    lines.push("","Aguardo a confirmação. Obrigado!");
    return lines.join("\n");
  }
  function openCheckout(){
    if(!count())return;
    $("reviewTotal").textContent=money(total());$("messageSection").hidden=true;$("message").value="";$("copyStatus").textContent="";updateDelivery();$("checkoutDialog").showModal();
  }
  async function copy(text,status,field){
    try {if(!navigator.clipboard)throw new Error("Clipboard indisponível");await navigator.clipboard.writeText(text);status.textContent="Copiado!";}
    catch {if(field){field.focus();field.select();}status.textContent="Selecione e copie o texto manualmente.";}
  }
  function shareAddress(){
    let candidate=cfg.publicUrl || location.href;
    try{const url=new URL(candidate,location.href);if(url.protocol!=="https:" && url.protocol!=="http:")return null;url.hash="";return url.href;}catch{return null;}
  }
  function drawQR(url){
    const canvas=$("qrCanvas"),ctx=canvas.getContext("2d");
    try{
      const qr=new window.MenuQRCode(-1,1);qr.addData(url);qr.make();
      const cells=qr.getModuleCount(),quiet=4,scale=Math.floor(240/(cells+quiet*2));
      if(scale<1)throw Error("Endereço longo demais");
      const side=(cells+quiet*2)*scale,offset=Math.floor((240-side)/2)+quiet*scale;
      ctx.fillStyle="#fff";ctx.fillRect(0,0,240,240);ctx.fillStyle="#000";
      for(let y=0;y<cells;y++)for(let x=0;x<cells;x++)if(qr.isDark(y,x))ctx.fillRect(offset+x*scale,offset+y*scale,scale,scale);
      return true;
    }catch{return false;}
  }
  function openShare(){
    const url=shareAddress();$("shareUrl").value=url||"";$("shareStatus").textContent="";
    const qrReady=!!url&&drawQR(url);$("qrCanvas").hidden=!qrReady;$("copyLink").disabled=!url;
    $("shareNote").textContent=!url?"Publique o cardápio em um endereço HTTP(S) para gerar o QR Code.":!qrReady?"O QR Code não pôde ser gerado; copie o link.":/localhost|127\.0\.0\.1/.test(url)?"Endereço de teste local; o QR só funcionará em outros dispositivos após publicação.":"Escaneie o código para abrir o cardápio.";
    $("shareDialog").showModal();
  }
  function setOptions(select,values){select.replaceChildren(...values.map(value=>{const option=el("option","",value);option.value=value;return option;}));}
  function init(){
    for(const [key,val] of Object.entries(cfg.theme||{}))if(["accent","background","ink"].includes(key)&&/^#[0-9a-f]{6}$/i.test(val))document.documentElement.style.setProperty("--"+key,val);
    $("eyebrow").textContent=cfg.eyebrow||"";
    $("eyebrow").hidden=!cfg.eyebrow;
    $("heroPhoto").className="hero-photo food-photo p"+(Number.isInteger(cfg.heroPhoto)?Math.max(0,Math.min(5,cfg.heroPhoto)):0);
    $("heroPhoto").setAttribute("aria-label",cfg.heroAlt||cfg.name);
    if(typeof cfg.heroImage==="string" && /^(https:\/\/|\.\/|images\/)/.test(cfg.heroImage)){const img=el("img");img.src=cfg.heroImage;img.alt=cfg.heroAlt||cfg.name;img.style.cssText="width:100%;height:100%;object-fit:cover;display:block";$("heroPhoto").append(img);}
    $("brand").textContent=cfg.name;$("initials").textContent=cfg.initials;$("headline").textContent=cfg.tagline;$("intro").textContent=cfg.description;document.title=cfg.name+" — Cardápio digital";
    $("demoNotice").hidden=!cfg.demo && validPhone();
    if(!cfg.demo&&!validPhone())$("demoNotice").textContent="Cardápio em configuração: WhatsApp ainda não configurado. Nenhum pedido real poderá ser enviado.";
    setOptions($("fulfillment"),cfg.fulfillment);setOptions($("payment"),cfg.paymentMethods);
    restore();renderCategories();renderProducts();renderCart();
    $("search").addEventListener("input",renderProducts);
    $("cartToggle").addEventListener("click",jumpCart);$("mobileCart").addEventListener("click",jumpCart);
    $("clearCart").addEventListener("click",()=>{cart.clear();persist();renderCart()});
    $("checkout").addEventListener("click",openCheckout);
    $("fulfillment").addEventListener("change",updateDelivery);
    $("orderForm").addEventListener("input",()=>{$("messageSection").hidden=true});
    $("orderForm").addEventListener("submit",ev=>{
      ev.preventDefault();if(!count()||!ev.target.reportValidity())return;
      const data=new FormData(ev.target);
      if(data.get("fulfillment")==="Entrega"&&!String(data.get("address")||"").trim()){$("orderForm").elements.address.focus();return;}
      const msg=buildMessage(data);$("message").value=msg;$("messageSection").hidden=false;$("copyStatus").textContent="";
      const live=!cfg.demo&&validPhone();$("whatsappLink").hidden=!live;
      if(live)$("whatsappLink").href="https://wa.me/"+cfg.whatsapp+"?text="+encodeURIComponent(msg);else $("whatsappLink").removeAttribute("href");
      $("messageNotice").textContent=live?"O WhatsApp abrirá com esta mensagem. Revise e confirme o envio por lá.":"Modo demonstração: copie e teste a mensagem. Nenhuma mensagem será enviada para um telefone real.";
      $("messageSection").scrollIntoView({block:"nearest"});
    });
    $("copyOrder").addEventListener("click",()=>copy($("message").value,$("copyStatus"),$("message")));
    $("share").addEventListener("click",openShare);
    $("copyLink").addEventListener("click",()=>copy($("shareUrl").value,$("shareStatus"),$("shareUrl")));
    document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
    $("checkoutDialog").addEventListener("close",()=>{$("orderForm").reset();$("message").value="";$("messageSection").hidden=true;$("whatsappLink").removeAttribute("href")});
  }
  init();
})();
