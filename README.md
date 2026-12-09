# MiTienda ASUS · Reunión con Carmen

[Entrar en la tienda](https://urieljgv.github.io/TiendaWeb/cliente/) · [Modelo E-R](er.pdf) · [Caso de uso](caso-de-uso.pdf) · [Migración SQL](bd/cambios.sql)

La aplicación actual vive en **cliente/**. Permite consultar pedidos, repetir sus líneas según el stock disponible y valorar las compras de 1 a 5 estrellas. El selector usa clientes ficticios de clase. El precio y el nombre de cada línea quedan registrados al comprar. Si falta la fecha de una compra anterior a la migración, se indica en el historial.

## Preparar Supabase

1. Si el proyecto está vacío, ejecuta en SQL Editor **bd/tienda.sql**, **bd/datos-ejemplo.sql** y **bd/ampliar-asus.sql**, por ese orden. Si ya tiene las tablas y datos de esta práctica, continúa directamente en el paso 2.
2. Ejecuta **bd/cambios.sql** una sola vez. Después ejecuta **bd/ejemplo-reunion.sql** para añadir los casos ficticios de Mario y Ana.
3. En **cliente/config.js**, guarda la URL de tu proyecto y su clave pública **sb_publishable_…**. Con ambos valores vacíos la web muestra una demostración que guarda los cambios en el navegador. Cuando hay configuración, los fallos de la API se muestran en pantalla.
4. Abre la tienda y comprueba el historial de Mario (109,75 €), el mensaje de Ana y la compra inicial de Lucía (54,70 €).

La página de entrega es **/TiendaWeb/cliente/**. La memoria y las capturas del catálogo anterior siguen disponibles en **Documentacion/** y **Capturas/**. La demo y el historial de Git de la versión anterior se conservan en sus carpetas originales.

## Reservas, tallas y entrega

Todas las entradas HTML abren la tienda de cliente/. El carrito solo se compra después de revisar los datos de entrega y pulsar Confirmar compra. Las reservas se guardan por cliente en este navegador. Los artículos físicos requieren una dirección ficticia en España. Para las claves solo se pide el correo y el nombre.

Los cinco portátiles nuevos aparecen en Portátiles y admiten reservas. Para incorporarlos al stock compartido de Supabase puede ejecutarse bd/ampliar-portatiles.sql. La tienda detecta sus filas y activa Añadir al carrito sin duplicar productos.
