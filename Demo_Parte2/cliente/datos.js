// Adaptador de la parte 2. Cada archivo se carga de forma independiente.
let inventario, muestra;
async function leerJSON(nombre) {
  const respuesta = await fetch(nombre, {cache:'no-store'});
  if (!respuesta.ok) throw new Error(nombre);
  return respuesta.json();
}
const tienda = {
  async catalogo() {
    inventario ??= await leerJSON('catalogo.json');
    if (!Array.isArray(inventario.productos) || !Array.isArray(inventario.categorias)) throw new Error('Catálogo inválido');
    return inventario;
  },
  async clientes() {
    muestra = await leerJSON('clientes.json');
    if (!Array.isArray(muestra.clientes)) throw new Error('Clientes inválidos');
    return muestra.clientes;
  },
  async lineas(cliente) {
    return Object.entries(muestra.carritos[cliente] || {}).map(([producto_id,cantidad]) => ({producto_id:Number(producto_id),cantidad}));
  },
  async operar(cliente,accion,id) {
    const carro = muestra.carritos[cliente] ??= {};
    const producto = inventario.productos.find(p => p.id===id);
    if (accion==='comprar') {
      for (const [clave,cantidad] of Object.entries(carro)) {
        const p = inventario.productos.find(p => p.id===Number(clave));
        if (cantidad>p.stock) throw new Error('Solo quedan '+p.stock+' unidades de '+p.nombre);
      }
      for (const p of inventario.productos) p.stock -= carro[p.id] || 0;
      muestra.carritos[cliente]={};
    } else {
      const cantidad = accion==='quitar' ? 0 : (carro[id] || 0)+(accion==='sumar' ? 1 : -1);
      if (accion==='sumar' && cantidad>producto.stock) throw new Error('Solo quedan '+producto.stock+' unidades');
      if (cantidad<=0) delete carro[id]; else carro[id]=cantidad;
    }
  }
};
