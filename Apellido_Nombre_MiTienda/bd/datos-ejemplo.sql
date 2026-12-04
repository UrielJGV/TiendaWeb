-- Datos alternativos para una instalación vacía. Ejecutar una sola vez.
begin;
insert into public.categorias (id, nombre) values
  (1, 'Periféricos'),
  (2, 'Almacenamiento'),
  (3, 'Audio'),
  (4, 'Accesorios');
select setval(pg_get_serial_sequence('public.categorias','id'), (select max(id) from public.categorias));
insert into public.productos (id, categoria_id, nombre, descripcion, precio, stock) values
  (1, 1, 'Ratón inalámbrico', 'Ratón óptico de 2,4 GHz con receptor USB.', 19.9, 8),
  (2, 1, 'Teclado mecánico', 'Interruptores rojos y retroiluminación.', 59.9, 5),
  (3, 1, 'Monitor 24 pulgadas', 'Full HD, panel IPS a 75 Hz.', 139, 4),
  (4, 1, 'Webcam Full HD', '1080p con micrófono integrado.', 34.5, 6),
  (5, 2, 'Disco SSD 1 TB', 'NVMe M.2, hasta 3500 MB/s.', 79.9, 7),
  (6, 2, 'Memoria USB 64 GB', 'USB 3.2 con tapa.', 9.95, 15),
  (7, 2, 'Disco externo 2 TB', 'USB-C, formato de 2,5 pulgadas.', 74, 0),
  (8, 3, 'Auriculares con micro', 'Diadema con cable USB.', 29.9, 9),
  (9, 3, 'Altavoces 2.0', '20 W con conexión jack.', 24.5, 4),
  (10, 3, 'Micrófono USB', 'Cardioide, para clases y streaming.', 49, 3),
  (11, 4, 'Alfombrilla XL', '90 × 40 cm con base antideslizante.', 14.9, 12),
  (12, 4, 'Soporte para portátil', 'Aluminio, altura regulable.', 27.5, 5);
select setval(pg_get_serial_sequence('public.productos','id'), (select max(id) from public.productos));
insert into public.clientes (id, nombre, email) values
  (1, 'Lucía Martín', 'cliente1@example.test'),
  (2, 'Pablo Ruiz', 'cliente2@example.test'),
  (3, 'Nora Gil', 'cliente3@example.test'),
  (4, 'Álex Vega', 'cliente4@example.test');
select setval(pg_get_serial_sequence('public.clientes','id'), (select max(id) from public.clientes));
insert into public.carritos (id, cliente_id, estado) values
  (1, 1, 'abierto'),
  (2, 2, 'abierto');
select setval(pg_get_serial_sequence('public.carritos','id'), (select max(id) from public.carritos));
insert into public.carrito_productos (id, carrito_id, producto_id, cantidad) values
  (1, 1, 1, 2),
  (2, 1, 11, 1),
  (3, 2, 2, 1),
  (4, 2, 6, 2);
select setval(pg_get_serial_sequence('public.carrito_productos','id'), (select max(id) from public.carrito_productos));
commit;
