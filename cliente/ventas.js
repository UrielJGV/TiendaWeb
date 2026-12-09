'use strict';
const ofertas=[
  {id:'ps5',nombre:'PlayStation 5 Slim Digital',tipo:'Consola',detalle:'1 TB · Pack Fortnite Cobalt Star',precio:44990,img:'ps5.jpg'},
  {id:'hyperx',nombre:'HyperX Cloud III',tipo:'Auriculares',detalle:'Con cable · Acabado negro y rojo',precio:7490,img:'hyperx.jpg'},
  {id:'hollow',nombre:'Hollow Knight',tipo:'Clave Steam',detalle:'PC · Aventura y exploración',precio:1199,img:'hollow.jpg',digital:true},
  {id:'stardew',nombre:'Stardew Valley',tipo:'Clave Steam',detalle:'PC · Simulación de granja',precio:1299,img:'stardew.jpg',digital:true}
];
const reservaKey='mitienda-preventas-v1';
let confirmacionVenta=null, clienteFormulario=null, ultimaVista='';
function datosReservas(){
  const raw=localStorage.getItem(reservaKey);
  return raw?JSON.parse(raw):{};
}
function reservaCliente(){
  return datosReservas()[estado.cliente]||{cesta:{},pedidos:[]};
}
function editarReserva(accion){
  const todos=datosReservas();
  const actual=todos[estado.cliente]||{cesta:{},pedidos:[]};
  accion(actual);
  todos[estado.cliente]=actual;
  localStorage.setItem(reservaKey,JSON.stringify(todos));
}
function vistaVentas(){return location.hash.slice(1);}
function esCheckout(v){return v==='compra'||v==='reserva';}
function cestaVenta(v){
  if(v==='reserva'){
    const cesta=reservaCliente().cesta;
    return ofertas.filter(o=>cesta[o.id]>0).map(o=>({...o,cantidad:cesta[o.id]}));
  }
  return estado.lineas.map(l=>{
    const p=estado.productos.find(p=>p.id===l.producto_id);
    return p?{nombre:p.nombre,precio:Math.round(p.precio*100),cantidad:l.cantidad}:null;
  }).filter(Boolean);
}
function monto(lineas){return lineas.reduce((s,l)=>s+l.precio*l.cantidad,0);}
function pintarVentas(){
  const v=vistaVentas(),pre=v==='preventas',pago=esCheckout(v),fin=v==='confirmado'&&confirmacionVenta?.cliente===estado.cliente;
  $('tienda-base').hidden=pre||pago||fin; $('preventas').hidden=!pre; $('finalizar').hidden=!pago; $('confirmacion').hidden=!fin;
  document.querySelectorAll('.secciones a').forEach((a,i)=>a.setAttribute('aria-current',(i===1?(pre||v==='reserva'):(!pre&&v!=='reserva'))?'page':'false'));
  if(pre){
    $('pre-productos').innerHTML=ofertas.map(o=>`<article class="pre-card"><div class="pre-img ${o.digital?'digital':''}"><img src="imagenes/${o.img}" alt="${o.nombre}"></div><div class="info"><p class="familia">${o.tipo}</p><h3>${o.nombre}</h3><p class="desc">${o.detalle}</p><div class="precio"><strong>${dinero(o.precio)}</strong><button class="sumar" data-pre="${o.id}" ${estado.ocupado||!estado.cliente?'disabled':''}>Reservar</button></div></div></article>`).join('');
    try{
      const lineas=cestaVenta('reserva'),r=reservaCliente();
      $('pre-lineas').innerHTML=lineas.map(o=>`<div class="pre-linea"><strong>${o.nombre}</strong><div><button aria-label="Restar ${o.nombre}" data-resta="${o.id}">−</button> ${o.cantidad} <button aria-label="Sumar ${o.nombre}" data-pre="${o.id}">+</button> · ${dinero(o.precio*o.cantidad)}</div></div>`).join('')||'<p>Tu reserva está vacía.</p>';
      $('pre-total').textContent=dinero(monto(lineas));$('pre-continuar').disabled=!lineas.length||estado.ocupado||!estado.cliente;
      $('pre-historial').innerHTML=r.pedidos.map(p=>`<article class="pre-linea"><strong>${escapar(p.ref)} · ${dinero(p.total)}</strong><p>${escapar(p.lineas.map(l=>l.cantidad+' × '+l.nombre).join(' · '))}</p></article>`).join('')||'<p>Todavía no has reservado ningún producto.</p>';
    }catch{ $('pre-aviso').textContent='No se pueden leer las reservas en este navegador.';$('pre-continuar').disabled=true; }
  }
  if(pago){
    const precompra=v==='reserva',form=$('form-entrega');
    if(clienteFormulario!==estado.cliente||ultimaVista!==v){
      form.reset();clienteFormulario=estado.cliente;$('error-venta').textContent='';
    }
    const l=cestaVenta(v),fisico=l.some(x=>!x.digital);
    $('titulo-pago').textContent=precompra?'Finalizar reserva':'Finalizar compra';
    $('regresar').href=precompra?'#preventas':'#carrito';
    $('campos-envio').disabled=!fisico;$('campos-envio').hidden=!fisico;$('aviso-digital').hidden=fisico;
    $('resumen-venta').innerHTML=l.map(x=>`<p>${x.cantidad} × ${escapar(x.nombre)} <strong>${dinero(x.precio*x.cantidad)}</strong></p>`).join('')+(l.length?`<div class="total">Total <strong>${dinero(monto(l))}</strong></div>`:'<p>Tu selección está vacía.</p>');
    $('confirmar-venta').textContent=precompra?'Confirmar reserva':'Confirmar compra';
    $('confirmar-venta').disabled=!estado.cliente||estado.ocupado||!l.length||(!precompra&&(!estado.carritoOK||!estado.catalogoOK));
  }
  if(fin){
    $('titulo-confirmacion').textContent=confirmacionVenta.reserva?'Reserva confirmada':'Compra confirmada';
    $('recibo').textContent=confirmacionVenta.texto;
    $('volver-tienda').href=confirmacionVenta.reserva?'#preventas':'#mis-pedidos';
    $('volver-tienda').textContent=confirmacionVenta.reserva?'Ver mis reservas →':'Ver mis pedidos →';
  }
  ultimaVista=v;
}
window.addEventListener('hashchange',()=>{
  pintarVentas();
  if(['preventas','compra','reserva','confirmado'].includes(vistaVentas()))window.scrollTo(0,0);
  else document.getElementById(vistaVentas())?.scrollIntoView();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled||estado.ocupado||!estado.cliente)return;
  if(b.id==='pre-continuar'){location.hash='reserva';return;}
  const id=b.dataset.pre||b.dataset.resta;
  if(!ofertas.some(o=>o.id===id))return;
  try{
    editarReserva(r=>{const n=(r.cesta[id]||0)+(b.dataset.pre?1:-1);if(n>0)r.cesta[id]=n;else delete r.cesta[id];});
    $('pre-aviso').textContent='Reserva actualizada.';pintarVentas();
  }catch{ $('pre-aviso').textContent='No se ha podido guardar la reserva en este dispositivo.'; }
});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='form-entrega')return;
  e.preventDefault();
  if(estado.ocupado||!estado.cliente)return;
  const form=e.target,v=vistaVentas(),reserva=v==='reserva';
  if(!esCheckout(v)||!form.reportValidity())return;
  const l=cestaVenta(v),cliente=estado.cliente;
  if(!l.length)return;
  const f=new FormData(form),valor=k=>String(f.get(k)||'').trim();
  const fisico=l.some(x=>!x.digital);
  if(!valor('nombre')||(fisico&&(!valor('calle')||!valor('localidad')))){
    $('error-venta').textContent='Completa los datos de entrega.';return;
  }
  const destino=fisico?[valor('calle'),valor('cp'),valor('localidad')].join(', '):valor('correo');
  const texto=valor('nombre')+' · '+dinero(monto(l))+' · '+(fisico?'Envío simulado a ':'Entrega digital simulada a ')+destino+(fisico&&l.some(x=>x.digital)?' · Claves digitales: '+valor('correo'):'');
  estado.ocupado=true;pintar();$('error-venta').textContent='';
  try{
    if(reserva){
      editarReserva(r=>{
        r.pedidos.unshift({ref:'Reserva '+(r.pedidos.length+1),total:monto(l),lineas:l.map(x=>({nombre:x.nombre,cantidad:x.cantidad}))});r.cesta={};
      });
    }else{
      await tienda.operar(cliente,'comprar',null);
      await Promise.all([cargarCarrito(),cargarCatalogo(),cargarHistorial()]);
    }
    confirmacionVenta={cliente,reserva,texto};form.reset();location.hash='confirmado';
  }catch(err){
    $('error-venta').textContent=err.publico||'No se ha podido confirmar. Revisa el carrito antes de volver a intentarlo.';
    if(!reserva)await Promise.all([cargarCarrito(),cargarCatalogo(),cargarHistorial()]);
  }finally{estado.ocupado=false;pintar();}
});
