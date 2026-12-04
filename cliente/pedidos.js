const historial={pedidos:[],notas:[],errorPedidos:'',errorNotas:''};
const fechaCompra=new Intl.DateTimeFormat('es-ES',{dateStyle:'long',timeStyle:'short',timeZone:'Europe/Madrid'});
async function cargarHistorial() {
  const resultados=await Promise.allSettled([estado.cliente?tienda.pedidos(estado.cliente):Promise.resolve([]),tienda.valoraciones()]);
  const [p,n]=resultados;
  historial.pedidos=p.status==='fulfilled'?p.value:[];
  historial.notas=n.status==='fulfilled'?n.value:[];
  historial.errorPedidos=p.status==='rejected'?'No se han podido cargar tus pedidos. '+(p.reason.publico||''):'';
  historial.errorNotas=n.status==='rejected'?'No se han podido cargar las valoraciones. '+(n.reason.publico||''):'';
}
function mediaProducto(id) {
  if(historial.errorNotas) return 'Valoraciones no disponibles';
  const notas=historial.notas.filter(n=>n.producto_id===id);
  if(!notas.length) return 'Sin valoraciones';
  const media=notas.reduce((s,n)=>s+n.estrellas,0)/notas.length;
  return '★ '+media.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1})+' ('+notas.length+')';
}
function pintarPedidos() {
  $('avisos-pedidos').textContent=[historial.errorPedidos,historial.errorNotas].filter(Boolean).join(' ');
  const activo=estado.cliente && !estado.ocupado;
  $('lista-pedidos').innerHTML=historial.pedidos.map(p=>{
    const lineas=p.carrito_productos;
    const total=lineas.reduce((s,l)=>s+Math.round(l.precio_compra*100)*l.cantidad,0);
    return `<article class="pedido"><div class="pedido-titulo"><h3>Pedido #${Number(p.id)}</h3><span>${p.comprado_en?fechaCompra.format(new Date(p.comprado_en)):'Fecha anterior sin registrar'}</span></div>
    <ul>${lineas.map(l=>{
      const nota=historial.notas.find(n=>n.cliente_id===estado.cliente && n.producto_id===l.producto_id)?.estrellas;
      const nombre=escapar(l.nombre_compra);
      return `<li><div><strong>${nombre}</strong><small>${Number(l.cantidad)} × ${euro.format(l.precio_compra)}</small></div>
        <label>Tu valoración <select data-nota="${Number(l.producto_id)}" aria-label="Valorar ${nombre}" ${activo && !historial.errorNotas?'':'disabled'}><option value="">Elige estrellas</option>${[1,2,3,4,5].map(i=>'<option value="'+i+'" '+(i===nota?'selected':'')+'>'+i+' ★</option>').join('')}</select></label></li>`;
    }).join('')}</ul><div class="pedido-titulo"><strong>Total · ${dinero(total)}</strong><button class="sumar" data-repetir="${Number(p.id)}" ${activo?'':'disabled'}>Repetir pedido</button></div></article>`;
  }).join('') || (historial.errorPedidos?'':estado.ocupado?'Cargando…':estado.cliente?'Todavía no has hecho ningún pedido.':'Selecciona un cliente para consultar sus pedidos.');
}
async function actualizarPedido(accion) {
  if (estado.ocupado) return;
  estado.ocupado=true; pintar(); $('resultado-pedido').textContent='';
  try { $('resultado-pedido').textContent=await accion(); }
  catch(e) { $('resultado-pedido').textContent=e.publico||'No se ha podido completar la operación.'; }
  await Promise.all([cargarCarrito(),cargarHistorial()]); estado.ocupado=false; pintar();
}
document.addEventListener('click',e=>{
  const boton=e.target.closest('button[data-repetir]');
  if(boton) actualizarPedido(async()=>{
    const r=await tienda.repetir(estado.cliente,Number(boton.dataset.repetir));
    const faltan=r.faltan.map(f=>f.cantidad+' × '+f.nombre).join(', ');
    return 'Unidades añadidas al carrito: '+r.unidades+'.'+(faltan?' Sin stock suficiente: '+faltan+'.':'');
  });
});
document.addEventListener('change',e=>{
  if(e.target.matches('select[data-nota]') && e.target.value) {
    const id=Number(e.target.dataset.nota), nota=Number(e.target.value);
    actualizarPedido(async()=>{ await tienda.valorar(estado.cliente,id,nota);return 'Valoración guardada.'; });
  }
});
