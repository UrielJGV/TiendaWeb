begin;
lock table public.productos in share row exclusive mode;
insert into public.categorias(nombre) values ('Componentes') on conflict (nombre) do nothing;
insert into public.productos (categoria_id,nombre,descripcion,precio,stock)
select c.id, v.nombre,v.descripcion,v.precio,v.stock
from (values
('Periféricos','Logitech G502 HERO','Ratón gaming con sensor de 25.600 DPI.',39.95,5),
('Periféricos','Razer DeathAdder Essential','Ratón óptico blanco de 6.400 DPI.',22.95,7),
('Periféricos','Logitech M185','Ratón ambidiestro con receptor USB compacto.',12.95,8),
('Periféricos','Logitech K120 QWERTZ','Teclado de membrana con cable USB y distribución QWERTZ.',16.95,10),
('Periféricos','Corsair K55 RGB PRO','Teclado gaming negro con retroiluminación RGB.',54.95,11),
('Periféricos','Logitech MK270','Conjunto de teclado y ratón inalámbricos.',29.95,12),
('Periféricos','Logitech Brio 100','Webcam blanca para videollamadas en Full HD.',39.95,14),
('Almacenamiento','Samsung 990 PRO 1 TB','SSD NVMe PCIe 4.0 en formato M.2, hasta 7.450 MB/s de lectura.',159.95,15),
('Almacenamiento','Crucial BX500 480 GB','SSD SATA de 2,5 pulgadas para ampliar el almacenamiento.',44.95,6),
('Almacenamiento','Samsung T7 Shield 1 TB','SSD externo azul con conexión USB-C.',129.95,7),
('Almacenamiento','SanDisk Ultra Flair 128 GB','Memoria USB 3.0 con carcasa metálica.',16.95,8),
('Almacenamiento','Seagate Expansion Portable 2 TB','Disco duro externo de 2 TB con conexión USB.',79.95,9),
('Redes','TP-Link RE300','Repetidor Wi-Fi AC1200 de doble banda.',37.95,11),
('Audio','Creative Pebble V2','Pareja de altavoces de escritorio con alimentación USB-C.',29.95,14),
('Audio','HyperX Cloud Stinger 2','Auriculares gaming negros con micrófono.',44.95,15),
('Audio','Logitech G435 LIGHTSPEED','Auriculares gaming inalámbricos en negro.',64.95,5),
('Monitores','AOC 24G4X','Monitor gaming de 23,8 pulgadas con panel Fast IPS Full HD a 180 Hz.',139.95,7),
('Monitores','BenQ GW2490T','Monitor IPS de 23,8 pulgadas, Full HD y 100 Hz.',149.95,8),
('Componentes','Corsair 4000D AIRFLOW','Caja de PC negra con lateral de cristal templado.',99.95,11),
('Componentes','AMD Ryzen 5 7600X','Procesador de sobremesa AM5 con frecuencia base de 4,7 GHz.',199.95,12),
('Componentes','Intel Core i5-12400F','Procesador de sobremesa con frecuencia base de 2,5 GHz. Requiere gráfica dedicada.',139.95,13),
('Componentes','Cooler Master Hyper 212 Black Edition','Disipador de torre para refrigerar el procesador por aire.',39.95,14),
('Componentes','Corsair RM750e','Fuente modular de 750 W con certificación 80 PLUS Gold.',109.95,5),
('Componentes','AMD Ryzen 7 7700X','Procesador de sobremesa AM5 con frecuencia base de 4,5 GHz.',249.95,6),
('Componentes','MSI B550-A PRO','Placa base ATX con socket AM4, memoria DDR4 y ranuras M.2.',119.95,7)
) as v(categoria,nombre,descripcion,precio,stock)
join public.categorias c on c.nombre=v.categoria
where not exists (select 1 from public.productos p where p.nombre=v.nombre);
commit;
