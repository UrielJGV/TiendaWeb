-- Incorporación opcional al inventario compartido. Hasta entonces se ofrecen como reservas.
begin;
lock table public.productos in share row exclusive mode;
insert into public.productos(categoria_id,nombre,descripcion,precio,stock)
select c.id, datos.nombre, datos.descripcion, datos.precio, 5
from (values
  ('Lenovo IdeaPad Slim 3', 'Core i5-13420H · 16 GB · SSD de 512 GB', 579.0),
  ('HP Laptop 15', 'Ryzen 5 7520U · 16 GB · SSD de 512 GB', 489.0),
  ('Acer Aspire Go 15', 'Core 5 120U · 16 GB · SSD de 512 GB', 599.0),
  ('MSI Thin A15', 'Ryzen 5 7535HS · 16 GB · RTX 4050', 849.0),
  ('Dell Inspiron 15', 'Core i5-1334U · 16 GB · SSD de 512 GB', 619.0)
) as datos(nombre,descripcion,precio)
join public.categorias c on c.nombre='Portátiles'
where not exists(select 1 from public.productos p where p.nombre=datos.nombre);
commit;
