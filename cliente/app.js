'use strict';
const $ = id => document.getElementById(id);
const estado = {productos:[],categorias:[],clientes:[],lineas:[],cliente:0,filtro:0,
  ocupado:false, catalogoOK:false, carritoOK:false};
const avisos = new Map();
const euro = new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
const dinero = centimos => euro.format(centimos/100);
const escapar = valor => String(valor).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const imagenes = new Map([
  ["Ratón inalámbrico", "imagenes/1.webp"],
  ["Teclado mecánico", "imagenes/2.webp"],
  ["Monitor 24 pulgadas", "imagenes/3.webp"],
  ["Webcam Full HD", "imagenes/4.webp"],
  ["Disco SSD 1 TB", "imagenes/5.webp"],
  ["Memoria USB 64 GB", "imagenes/6.webp"],
  ["Disco externo 2 TB", "imagenes/7.webp"],
  ["Auriculares con micro", "imagenes/8.webp"],
  ["Altavoces 2.0", "imagenes/9.webp"],
  ["Micrófono USB", "imagenes/10.webp"],
  ["Alfombrilla XL", "imagenes/11.webp"],
  ["Soporte para portátil", "imagenes/12.webp"]
]);
function informar(area,error) {
  if (!error) avisos.delete(area);
  else {
    const prefijo = {catalogo:'No se ha podido cargar el catálogo.',clientes:'No se han podido cargar los clientes.',carrito:'No se ha podido cargar el carrito.'};
    const detalle = error.publico || '';
    avisos.set(area, detalle.startsWith('No se ha podido conectar') || detalle==='No hay conexión' ? detalle : [prefijo[area],detalle].filter(Boolean).join(' '));
  }
  $('errores').innerHTML = [...new Set(avisos.values())].map(a=>'<p class="alert alert-danger">'+escapar(a)+'</p>').join('');
}
async function cargarCatalogo() {
  try {
    const datos=await tienda.catalogo();
    const categoria=datos.categorias.find(c=>c.nombre==='Portátiles');
    const adicionales=categoria ? portatilesNuevos.flatMap((o,i)=>datos.productos.some(p=>p.nombre===o.nombre)?[]:[{
      id:-100-i,nombre:o.nombre,descripcion:o.detalle,precio:o.precio/100,categoria_id:categoria.id,oferta:o.id
    }]) : [];
    estado.productos=[...datos.productos,...adicionales]; estado.categorias=datos.categorias; estado.catalogoOK=true;
    informar('catalogo');
  } catch(e) { estado.catalogoOK=false; estado.productos=[]; estado.categorias=[]; informar('catalogo',e); }
}
async function cargarClientes() {
  try {
    estado.clientes=await tienda.clientes();
    estado.cliente=estado.clientes[0]?.id || 0; informar('clientes');
  } catch(e) { estado.clientes=[]; estado.cliente=0; informar('clientes',e); }
  $('cliente').innerHTML=estado.clientes.map(c=>'<option value="'+Number(c.id)+'">'+escapar(c.nombre)+'</option>').join('') || '<option>Sin clientes</option>';
}
async function cargarCarrito() {
  estado.lineas=[]; estado.carritoOK=false;
  try {
    if (estado.cliente) { estado.lineas=await tienda.lineas(estado.cliente); estado.carritoOK=true; }
    informar('carrito');
  } catch(e) { informar('carrito',e); }
}
const normalizar = texto => String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
for(const o of portatilesNuevos) fichas[o.nombre]={sku:o.sku,detalle:o.detalle,foto:'imagenes/'+o.img,fuente:o.fuente};
function botonProducto(p,habilitado,etiqueta) {
  if(p.oferta)return '<button class="sumar" data-portatil="'+escapar(p.oferta)+'" '+(habilitado?'':'disabled')+'>Reservar</button>';
  return '<button class="sumar" data-accion="sumar" data-id="'+Number(p.id)+'" aria-label="Añadir '+escapar(p.nombre)+'" '+(habilitado&&p.stock>0?'':'disabled')+'>'+etiqueta+'</button>';
}
const ordenEditorial=new Map(['ASUS Zenbook 14 OLED','ASUS TUF Gaming A16','ASUS Vivobook 15','ASUS ROG G700',...Object.keys(fichas).filter(n=>!['ASUS Zenbook 14 OLED','ASUS TUF Gaming A16','ASUS Vivobook 15','ASUS ROG G700'].includes(n))].map((nombre,i)=>[nombre,i]));
function visibles(productos,filtro) {
  const consulta=normalizar($('buscar').value.trim());
  const lista=productos.filter(p=>{
    const f=fichas[p.nombre];
    const texto=[p.nombre,p.descripcion,f?.sku,f?.detalle].join(' ');
    return (!filtro || p.categoria_id===filtro || (filtro===-1 && f?.novedad)) && normalizar(texto).includes(consulta);
  });
  const orden=$('orden').value;
  if (orden==='menor') return lista.sort((a,b)=>a.precio-b.precio);
  if (orden==='mayor') return lista.sort((a,b)=>b.precio-a.precio);
  return lista.sort((a,b)=>(ordenEditorial.get(a.nombre) ?? 100)-(ordenEditorial.get(b.nombre) ?? 100));
}
function abrirFicha(p) {
  if (!p) return;
  const f=fichas[p.nombre];
  const img=f?.foto || imagenes.get(p.nombre) || 'iconos/shopping-bag.svg';
  const comprar=estado.cliente && estado.carritoOK && !estado.ocupado;
  $('contenido-ficha').innerHTML=`<img class="imagen-ficha" alt="" src="${img}"><div class="datos-ficha">
    <p class="familia">${escapar(estado.categorias.find(c=>c.id===p.categoria_id)?.nombre || '')}</p>
    <h2 id="nombre-ficha">${escapar(p.nombre)}</h2><p class="modelo">${escapar(f?.sku || '')}</p>
    <p>${escapar(p.descripcion)}</p><p>${escapar(f?.detalle || '')}</p>
    <p><strong>${euro.format(p.precio)}</strong> · ${p.oferta?'Disponible para reservar':p.stock ? Number(p.stock)+' disponibles':'Agotado'}</p>
    ${botonProducto(p,comprar,'Añadir al carrito')}
    ${f ? '<a class="referencia-foto" href="'+escapar(f.fuente)+'" target="_blank" rel="noopener">Foto y referencia del modelo ↗</a>' : ''}
    </div>`;
  $('ficha').showModal();
}
$('buscar').addEventListener('input',()=>pintar());
$('orden').addEventListener('change',()=>pintar());
$('destacado').addEventListener('click',()=>abrirFicha(estado.productos.find(p=>p.nombre==='ASUS Zenbook 14 OLED')));
$('ficha').querySelector('.cerrar').addEventListener('click',()=>$('ficha').close());
function pintar() {
  const {productos,categorias,clientes,lineas,cliente,filtro,ocupado}=estado;
  const habilitado=!ocupado && estado.catalogoOK && estado.carritoOK && cliente;
  $('resumen').textContent=estado.catalogoOK ? productos.length+' productos · '+categorias.length+' categorías' : '';
  $('destacado').disabled=!productos.some(p=>p.nombre==='ASUS Zenbook 14 OLED');
  $('cliente').disabled=ocupado || !clientes.length;
  $('titular').textContent=clientes.find(c=>c.id===cliente)?.nombre || '';
  $('filtros').innerHTML=[{id:0,nombre:'Todos'},{id:-1,nombre:'Novedades de PcComponentes'},...[...categorias].sort((a,b)=>Number(b.nombre==='Portátiles')-Number(a.nombre==='Portátiles'))].map(c=>
    '<button class="filtro" data-filtro="'+Number(c.id)+'" aria-pressed="'+(c.id===filtro)+'">'+escapar(c.nombre)+'</button>').join('');
  const lista=visibles(productos,filtro);
  $('coincidencias').textContent=(filtro || $('buscar').value) ? lista.length+' resultados' : '';
  $('productos').innerHTML=lista.map(p=>{
    const categoria=categorias.find(c=>c.id===p.categoria_id)?.nombre || '';
    const f=fichas[p.nombre];
    const imagen=f?.foto || imagenes.get(p.nombre) || 'iconos/shopping-bag.svg';
    return `<article class="ficha"><button type="button" class="abrir-imagen lamina ${f?'foto-real':''}" aria-label="Ver ficha de ${escapar(p.nombre)}" data-ficha="${Number(p.id)}">
      <img src="${imagen}" alt="" loading="lazy" decoding="async">
      ${p.stock===0?'<span class="agotado">Agotado</span>':''}</button>
      <div class="info"><p class="familia">${escapar(categoria)}</p><h3>${escapar(p.nombre)}</h3><p class="desc">${escapar(p.descripcion)}</p>
      <p class="nota-producto">${mediaProducto(p.id)}</p><div class="precio"><strong>${euro.format(p.precio)}</strong>${botonProducto(p,habilitado,'+ Añadir')}</div></div></article>`;
  }).join('') || (estado.catalogoOK ? '<p>No hay productos'+(productos.length?' que coincidan con tu búsqueda o categoría.':'.')+'</p>' : '');
  let unidades=0,total=0;
  let completo=estado.catalogoOK;
  $('lineas').innerHTML=lineas.map(l=>{
    const p=productos.find(p=>p.id===l.producto_id);
    if (!p) completo=false;
    const nombre=escapar(p?.nombre || 'Producto no disponible');
    const importe=p ? Math.round(p.precio*100)*l.cantidad : 0;
    total+=importe; unidades+=l.cantidad;
    function control(accion,signo,label,clase='') {
      return `<button class="${clase}" data-accion="${accion}" data-id="${Number(l.producto_id)}" aria-label="${label} ${nombre}" ${habilitado?'':'disabled'}>${signo}</button>`;
    }
    return `<div class="linea"><h3>${nombre}</h3><div class="controles"><div class="cantidad">${control('restar','−','Restar una unidad de')}<span>${Number(l.cantidad)}</span>${control('sumar','+','Sumar una unidad de')}</div><strong>${p?dinero(importe):'—'}</strong>${control('quitar','×','Quitar','quitar')}</div></div>`;
  }).join('') || '<p class="vacio">Tu carrito está vacío</p>';
  $('total').textContent=completo || !unidades ? dinero(total) : '—';
  $('contador').textContent=unidades;
  pintarPedidos();
  pintarVentas();
  $('comprar').disabled=!habilitado || !unidades || !completo;
}
async function operar(accion,id=null) {
  if (estado.ocupado || !estado.cliente) return;
  estado.ocupado=true; $('mensaje').textContent=''; pintar();
  try {
    await tienda.operar(estado.cliente,accion,id);
    if (accion==='comprar') { $('mensaje').textContent='Compra realizada.'; await cargarCatalogo(); }
  } catch(e) { $('mensaje').textContent=e.publico || e.message || 'No se ha podido actualizar el carrito.'; }
  await Promise.all([cargarCarrito(),cargarHistorial()]); estado.ocupado=false; pintar();
}
$('cliente').addEventListener('change',async e=>{
  historial.pedidos=[]; $('resultado-pedido').textContent=''; estado.cliente=Number(e.target.value); estado.ocupado=true; estado.lineas=[]; $('mensaje').textContent=''; pintar();
  await Promise.all([cargarCarrito(),cargarHistorial()]); estado.ocupado=false; pintar();
});
document.addEventListener('click',e=>{
  const boton=e.target.closest('button');
  if (!boton || boton.disabled) return;
  if (boton.dataset.filtro!==undefined) { estado.filtro=Number(boton.dataset.filtro); pintar(); $('filtros').querySelector('[aria-pressed=true]').focus(); }
  else if (boton.dataset.ficha) abrirFicha(estado.productos.find(p=>p.id===Number(boton.dataset.ficha)));
  else if (boton.dataset.accion) {
    if ($('ficha').open) $('ficha').close();
    operar(boton.dataset.accion,Number(boton.dataset.id));
  }
  else if (boton.id==='comprar') location.hash='compra';
});
async function iniciar() {
  estado.ocupado=true;
  await Promise.all([cargarCatalogo(),cargarClientes()]);
  await Promise.all([cargarCarrito(),cargarHistorial()]); estado.ocupado=false; pintar();
}
iniciar();
