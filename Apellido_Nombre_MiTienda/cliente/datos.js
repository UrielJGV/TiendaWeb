// Parte 3. Todas las lecturas y escrituras pasan por la API REST de Supabase.
function fallo(mensaje) {
  const error=new Error(mensaje);
  error.publico=mensaje;
  return error;
}
async function solicitar(ruta, opciones={}) {
  if (!SUPABASE_URL.trim() || !SUPABASE_PUBLIC_KEY.trim()) {
    throw fallo('Completa la URL y la clave pública en cliente/config.js.');
  }
  const clave=SUPABASE_PUBLIC_KEY.trim();
  const cabeceras={apikey:clave};
  if (clave.startsWith('eyJ')) cabeceras.Authorization='Bearer '+clave;
  if (opciones.body) cabeceras['Content-Type']='application/json';
  let respuesta;
  try {
    respuesta=await fetch(SUPABASE_URL.trim().replace(/\/+$/,'')+'/rest/v1/'+ruta,{
      ...opciones,headers:cabeceras,cache:'no-store',signal:AbortSignal.timeout(12000)
    });
  } catch { throw fallo('No hay conexión'); }
  if (!respuesta.ok) {
    const detalle=await respuesta.json().catch(()=>({}));
    if (detalle.code==='P0001') throw fallo(detalle.message);
    throw fallo('No se ha podido conectar con la tienda ('+respuesta.status+').');
  }
  const cuerpo=await respuesta.text();
  return cuerpo ? JSON.parse(cuerpo) : null;
}
const tienda={
  async catalogo() {
    const [categorias,productos]=await Promise.all([
      solicitar('categorias?select=id,nombre&order=id'),
      solicitar('productos?select=id,categoria_id,nombre,descripcion,precio,stock&order=id')
    ]);
    return {categorias,productos};
  },
  clientes() { return solicitar('clientes?select=id,nombre&order=id'); },
  async lineas(cliente) {
    const carritos=await solicitar('carritos?select=id&cliente_id=eq.'+Number(cliente)+'&estado=eq.abierto&limit=1');
    return carritos.length ? solicitar('carrito_productos?select=producto_id,cantidad&carrito_id=eq.'+Number(carritos[0].id)+'&order=id') : [];
  },
  operar(cliente,accion,producto) {
    return solicitar('rpc/operar_carrito',{method:'POST',body:JSON.stringify({
      p_cliente:cliente,p_accion:accion,p_producto:producto
    })});
  }
};
