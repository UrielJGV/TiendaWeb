// El proyecto Supabase tiene prioridad. La demostración identifica su almacenamiento local.
if (location.protocol==='file:' || (!SUPABASE_URL && !SUPABASE_PUBLIC_KEY)) {
  const clave='mitienda-reunion-demo-v1';
  const aviso=document.createElement('p');
  aviso.className='alert alert-secondary';
  aviso.textContent='Demostración local · Los pedidos y las valoraciones se guardan en este navegador.';
  document.querySelector('#errores').before(aviso);
  let datos;
  try { datos=JSON.parse(localStorage.getItem(clave)) || structuredClone(muestraInicial); }
  catch { datos=structuredClone(muestraInicial); }
  // Incorpora las altas del catálogo a las demostraciones guardadas con versiones anteriores.
  for (const tabla of ['categorias','productos']) {
    const ids=new Set(datos[tabla].map(fila=>fila.id));
    datos[tabla].push(...muestraInicial[tabla].filter(fila=>!ids.has(fila.id)));
  }
  function guardar(cambio) {
    const copia=structuredClone(datos);
    const resultado=cambio(copia);
    localStorage.setItem(clave,JSON.stringify(copia));
    datos=copia; return resultado;
  }
  Object.assign(tienda,{
    async catalogo(){ return {categorias:datos.categorias,productos:datos.productos}; },
    async clientes(){ return datos.clientes; },
    async lineas(c){return Object.entries(datos.carritos[c]||{}).map(([id,cantidad])=>({producto_id:Number(id),cantidad}));},
    async pedidos(c){return datos.pedidos.filter(p=>p.cliente===c).sort((a,b)=>b.comprado_en.localeCompare(a.comprado_en)||b.id-a.id);},
    async valoraciones(){return datos.notas;},
    async operar(c,accion,id){guardar(s=>{
      const carro=s.carritos[c]??={};
      if(accion==='comprar'){
        const lineas=Object.entries(carro).map(([k,cantidad])=>{
          const p=s.productos.find(p=>p.id===Number(k));
          if(cantidad>p.stock)throw fallo('Solo quedan '+p.stock+' unidades de '+p.nombre);
          p.stock-=cantidad;
          return {producto_id:p.id,cantidad,precio_compra:p.precio,nombre_compra:p.nombre};
        });
        if(!lineas.length)throw fallo('Tu carrito está vacío');
        s.pedidos.push({id:Math.max(0,...s.pedidos.map(p=>p.id))+1,cliente:c,comprado_en:new Date().toISOString(),carrito_productos:lineas});
        s.carritos[c]={};return;
      }
      const p=s.productos.find(p=>p.id===id);
      const n=accion==='quitar'?0:(carro[id]||0)+(accion==='sumar'?1:-1);
      if(accion==='sumar'&&n>p.stock)throw fallo('Solo quedan '+p.stock+' unidades');
      if(n>0)carro[id]=n;else delete carro[id];
    });},
    async repetir(c,id){return guardar(s=>{
      const pedido=s.pedidos.find(p=>p.id===id&&p.cliente===c);
      if(!pedido)throw fallo('Pedido desconocido');
      const carro=s.carritos[c]??={};const resultado={unidades:0,faltan:[]};
      for(const l of pedido.carrito_productos){
        const p=s.productos.find(p=>p.id===l.producto_id),actual=carro[p.id]||0;
        const n=Math.min(l.cantidad,Math.max(0,p.stock-actual));
        if(n)carro[p.id]=actual+n;
        resultado.unidades+=n;
        if(n<l.cantidad)resultado.faltan.push({nombre:p.nombre,cantidad:l.cantidad-n});
      } return resultado;
    });},
    async valorar(c,id,n){guardar(s=>{
      if(!Number.isInteger(n)||n<1||n>5||!s.pedidos.some(p=>p.cliente===c&&p.carrito_productos.some(l=>l.producto_id===id)))throw fallo('Valoración no permitida');
      const previa=s.notas.find(v=>v.cliente_id===c&&v.producto_id===id);
      if(previa)previa.estrellas=n;else s.notas.push({cliente_id:c,producto_id:id,estrellas:n});
    });}
  });
}
