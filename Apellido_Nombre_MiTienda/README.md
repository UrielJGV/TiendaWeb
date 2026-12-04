# MiTienda

Práctica de Desarrollo Web en Entorno Cliente · 2.º DAW. Catálogo de tecnología con filtros, selección de cliente y un carrito que se conserva al recargar la página. HTML, Bootstrap 5, JavaScript y PostgreSQL en Supabase.

## Puesta en marcha

1. Crea un proyecto vacío en Supabase. En **SQL Editor**, abre una consulta, pega el contenido de **bd/tienda.sql** y pulsa **Run**.
2. En otra consulta, ejecuta **bd/datos-ejemplo.sql** una sola vez. Si dispones de los datos oficiales del profesor, utilízalos en este paso en su lugar. Los datos incluidos reproducen el ejemplo del PDF.
3. Ejecuta **bd/ampliar-asus.sql**. Añade 18 artículos y cuatro categorías. Puedes volver a ejecutarlo sin duplicar filas ni restablecer existencias. Si ya tenías la práctica base instalada, empieza por este script.
4. En **cliente/config.js**, pega la URL del proyecto (del tipo https://TU-PROYECTO.supabase.co) y su clave pública **publishable** o **anon** entre las comillas correspondientes. Nunca uses una clave secret o service_role.
5. Abre la carpeta del proyecto en VS Code. Haz clic derecho en **cliente/index.html** y elige **Open with Live Server**. También puedes abrir un terminal dentro de la carpeta del proyecto, ejecutar `python -m http.server 5500 --directory cliente` y visitar http://localhost:5500.
6. Con Lucía Martín verás dos ratones y una alfombrilla, tres unidades entre dos productos. El total inicial es **54,70 €**. Cambia una cantidad y recarga para comprobar que se conserva. Verifica la fila en **Table Editor → carrito_productos**.

## Las tres revisiones

| Parte | Qué enseñar |
| --- | --- |
| 1 · Base de datos | En Table Editor, 8 categorías, 30 productos, 4 clientes, 2 carritos y 4 líneas antes de modificar nada. En Policies, las cinco tablas tienen RLS y política de lectura. |
| 2 · Página con JSON | Abre la carpeta Demo_Parte2 o la rama Git `demo-asus` con Live Server. Prueba los filtros, el cambio de cliente, el stock y la compra. Los cambios de esta fase duran hasta recargar. |
| 3 · Supabase | Abre la versión final. Añade un producto, cambia de cliente y vuelve al primero. Comprar descuenta el stock y marca el carrito como comprado. La próxima incorporación abre otro carrito. |

## Errores que puedes enseñar

| Prueba | Resultado esperado |
| --- | --- |
| Parte 2. Renombra catalogo.json o rompe una coma y recarga | Aviso rojo de catálogo. Los clientes siguen cargando. |
| Parte 2. Renombra clientes.json y recarga | Aviso rojo de clientes. Se puede explorar y filtrar el catálogo. |
| Pulsa + hasta superar el stock | «Solo quedan N unidades». La cantidad se conserva. |
| Parte 3. Cambia una letra de la clave | Aviso con 401. |
| Escribe una URL de proyecto inexistente | «No hay conexión». |
| En SQL Editor ejecuta `revoke select on public.clientes from anon;` y recarga | Aviso de permisos. El catálogo sigue visible. Restaura con `grant select on public.clientes to anon;`. |
| Ejecuta `drop policy lectura_catalogo on public.productos;` y recarga | «No hay productos». Restaura con `create policy lectura_catalogo on public.productos for select to anon,authenticated using (true);`. |

Deshaz cada cambio antes de la siguiente prueba. Comprueba en F12 que la página sigue funcionando y no aparecen excepciones «Uncaught».

## Cómo explicarlo en clase

**Base de datos.** Una categoría agrupa productos y cada cliente puede tener varios carritos. La tabla carrito_productos une cada carrito con sus productos y guarda la cantidad. Un índice permite un único carrito abierto por cliente.

**Cliente.** app.js pinta la pantalla y responde a filtros y botones. datos.js se encarga de obtener los datos. En la parte 2 lee los dos JSON por separado. En la parte 3 usa fetch contra la API REST.

**Compra.** La función SQL operar_carrito aplica los cambios dentro de una transacción. Al comprar, comprueba el stock de todas las líneas. Si alguna falla se cancela la compra entera. Los importes de pantalla se suman en céntimos.

**Permisos.** GRANT permite consultar las tablas y las políticas RLS permiten leer sus filas. Las escrituras pasan por la función SQL. El selector compartido es para clientes ficticios de clase. Cualquier visitante con la clave pública puede operar como cualquiera de esos clientes.

## Entrega

Obtén el visto bueno del profesor al acabar cada parte. Entrega la carpeta final comprimida como **Apellido_Nombre_MiTienda.zip**, con tu apellido y nombre reales. Conserva el proyecto de Supabase hasta recibir la nota. La rama catalogo-asus contiene la parte 3 ampliada y demo-asus conserva la demo. La rama main mantiene la práctica original con 12 artículos.

Bootstrap y los iconos Lucide están incluidos localmente en cliente/. Sus licencias están en cliente/vendor/.

Las doce ilustraciones de producto y la portada se modelaron en 3D para esta práctica. Las imágenes WebP están en cliente/imagenes/.

## Catálogo ASUS

Busca por modelo o componente, filtra por familia y ordena por precio. Pulsa una imagen para consultar la ficha y su referencia. Los precios son orientativos para clase.
