'use strict';
const ofertas=[
  {id:'ps5',nombre:'PlayStation 5 Slim Digital',tipo:'Consola',detalle:'1 TB · Pack Fortnite Cobalt Star',precio:44990,img:'ps5.jpg'},
  {id:'hyperx',nombre:'HyperX Cloud III',tipo:'Auriculares',detalle:'Con cable · Acabado negro y rojo',precio:7490,img:'hyperx.jpg'},
  {id:'hollow',nombre:'Hollow Knight',tipo:'Clave Steam',detalle:'PC · Aventura y exploración',precio:1199,img:'hollow.jpg',digital:true},
  {id:'stardew',nombre:'Stardew Valley',tipo:'Clave Steam',detalle:'PC · Simulación de granja',precio:1299,img:'stardew.jpg',digital:true}
];
ofertas.push(...juegosNuevos,...portatilesNuevos);
for(const modelo of coleccionWS){
  for(const talla of tallasWS) ofertas.push({...modelo,id:modelo.id+'-'+talla,nombre:modelo.nombre+' · '+modelo.detalle+' · '+talla});
}
function cardReserva(o,moda=false){
  const media=o.atlas===undefined?'<img loading="lazy" src="imagenes/'+o.img+'" alt="'+escapar(o.nombre)+'">':
    '<span class="caratula" role="img" aria-label="'+escapar(o.nombre)+'" style="background-image:url(imagenes/steam-'+o.atlas+'.webp);background-position:'+o.pos*25+'% center"></span>';
  const talla=moda?'<label>Talla <select aria-label="Talla de '+escapar(o.nombre)+'">'+tallasWS.map(t=>'<option>'+t+'</option>').join('')+'</select></label>':'';
  return `<article class="pre-card"><div class="pre-img ${o.digital?'digital':''}">${media}</div><div class="info"><p class="familia">${escapar(o.tipo)}</p><h3>${escapar(o.nombre)}</h3><p class="desc">${escapar(o.detalle)}</p>${talla}<div class="precio"><strong>${dinero(o.precio)}</strong><button class="sumar" ${moda?'data-modelo':'data-pre'}="${o.id}" ${estado.ocupado||!estado.cliente?'disabled':''}>Reservar</button></div></div></article>`;
}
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
  const v=vistaVentas(),moda=v==='women-secret',pre=v==='preventas'||moda,pago=esCheckout(v),fin=v==='confirmado'&&confirmacionVenta?.cliente===estado.cliente;
  $('tienda-base').hidden=pre||pago||fin; $('preventas').hidden=!pre; $('finalizar').hidden=!pago; $('confirmacion').hidden=!fin;
  const seccion=moda?'#women-secret':(pre||v==='reserva')?'#preventas':'#inicio';
  document.querySelectorAll('.secciones a').forEach(a=>a.setAttribute('aria-current',a.hash===seccion?'page':'false'));
  if(pre){
    if(ultimaVista!==v)$('buscar-reserva').value='';
    const cabecera=document.querySelector('.pre-cab');
    cabecera.classList.toggle('moda',moda);
    cabecera.querySelector('h1').textContent=moda?'Women’secret':'Preventas';
    cabecera.querySelector('.kicker').textContent=moda?'Ropa interior':'Reservas de gaming';
    cabecera.querySelector('p:last-child').textContent=moda?'Elige modelo, color y talla para tu reserva de clase.':'Consolas, auriculares y 52 juegos de Steam para reservar.';
    const consulta=normalizar($('buscar-reserva').value.trim());
    const coincide=o=>normalizar(o.nombre+' '+o.tipo+' '+o.detalle).includes(consulta);
    const equipos=ofertas.filter(o=>o.tipo==='Consola'||o.tipo==='Auriculares');
    const productos=(moda?coleccionWS:equipos).filter(coincide);
    $('titulo-equipo').hidden=moda||!productos.length;
    $('grupo-steam').hidden=moda;
    $('pre-productos').innerHTML=productos.map(o=>cardReserva(o,moda)).join('')||(moda?'<p>No hay modelos con ese nombre o color.</p>':'');
    if(!moda){
      const orden=$('orden-steam').value;
      const juegos=ofertas.filter(o=>o.digital&&coincide(o)).sort((a,b)=>{
        const precio=orden==='asc'?a.precio-b.precio:orden==='desc'?b.precio-a.precio:0;
        return precio||a.nombre.localeCompare(b.nombre,'es',{numeric:true,sensitivity:'base'});
      });
      $('cuenta-steam').textContent=juegos.length===1?'1 juego':juegos.length+' juegos';
      $('juegos-steam').innerHTML=juegos.map(o=>cardReserva(o)).join('')||'<p>No hay juegos que coincidan con tu búsqueda.</p>';
    }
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
  if(['preventas','women-secret','compra','reserva','confirmado'].includes(vistaVentas()))window.scrollTo(0,0);
  else document.getElementById(vistaVentas())?.scrollIntoView();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled||estado.ocupado||!estado.cliente)return;
  if(b.id==='pre-continuar'){location.hash='reserva';return;}
  const modelo=b.dataset.modelo;
  const id=modelo?modelo+'-'+b.closest('.pre-card').querySelector('select').value:b.dataset.pre||b.dataset.resta||b.dataset.portatil;
  if(!ofertas.some(o=>o.id===id))return;
  try{
    editarReserva(r=>{const n=(r.cesta[id]||0)+(b.dataset.resta?-1:1);if(n>0)r.cesta[id]=n;else delete r.cesta[id];});
    if(b.dataset.portatil){if($('ficha').open)$('ficha').close();location.hash='reserva';}
    $('pre-aviso').textContent='Reserva actualizada.';pintarVentas();
  }catch{ $('pre-aviso').textContent='No se ha podido guardar la reserva en este dispositivo.'; }
});
document.querySelector('#orden-steam').addEventListener('change',pintarVentas);
document.querySelector('#buscar-reserva').addEventListener('input',pintarVentas);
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
