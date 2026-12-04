-- Tras tienda.sql y los datos base. Añade el catálogo sin alterar pedidos ni existencias previas.
begin;
lock table public.categorias, public.productos in share row exclusive mode;
insert into public.categorias(nombre) values ('Portátiles'),('Sobremesa'),('Monitores'),('Redes')
on conflict(nombre) do nothing;
insert into public.productos(categoria_id,nombre,descripcion,precio,stock)
select c.id, p.nombre, p.descripcion, p.precio, p.stock
from (values
  ('Portátiles', 'ASUS Vivobook 15', 'Core 5 120U · 16 GB · SSD de 512 GB', 439, 9),
  ('Portátiles', 'ASUS Zenbook 14 OLED', 'Core Ultra 7 255H · 16 GB · SSD de 1 TB', 999, 6),
  ('Portátiles', 'ASUS TUF Gaming A16', 'Ryzen 7 260 · 16 GB · GeForce RTX 5070', 1449, 7),
  ('Portátiles', 'ASUS ROG Strix G16', 'Core i7-13650HX · 32 GB · GeForce RTX 4070', 2049, 3),
  ('Portátiles', 'ASUS ExpertBook P1', 'Core 3 100U · 8 GB · SSD de 256 GB', 579, 12),
  ('Portátiles', 'ASUS Vivobook Go 15', 'Ryzen 5 7520U · 8 GB · SSD de 512 GB', 489, 8),
  ('Sobremesa', 'ASUS NUC 15 Pro', 'Core Ultra 5 225H · 16 GB · SSD de 512 GB', 1069, 7),
  ('Sobremesa', 'ASUS ExpertCenter D5 SFF', 'Core i5-14500 · 16 GB · SSD de 512 GB', 939, 5),
  ('Sobremesa', 'ASUS ROG G700', 'Core Ultra 7 265KF · 32 GB · GeForce RTX 5070', 2279, 3),
  ('Sobremesa', 'ASUS V400 All-in-One', 'Core i5-13420H · 16 GB · SSD de 512 GB', 749, 4),
  ('Monitores', 'ASUS ProArt Display 27', '27″ · Panel IPS · Resolución QHD', 229, 8),
  ('Monitores', 'ASUS TUF Gaming 24', '23,8″ · Full HD · 180 Hz', 329, 5),
  ('Periféricos', 'ASUS ROG Harpe Ace', 'Ratón inalámbrico · Sensor de 36 000 ppp', 76.9, 11),
  ('Periféricos', 'ASUS ROG Strix Scope II 96', 'Teclado mecánico · Inalámbrico · RGB', 279, 5),
  ('Audio', 'ASUS ROG Pelta', 'Auriculares con micrófono · Bluetooth', 89, 7),
  ('Redes', 'ASUS RT-AX57', 'Router Wi-Fi 6 · Doble banda', 87.9, 8),
  ('Redes', 'ASUS USB-AX56', 'Adaptador USB · Wi-Fi 6 de doble banda', 62.9, 12),
  ('Redes', 'ASUS TUF Gaming AX3000 V2', 'Router Wi-Fi 6 · Doble banda · AiMesh', 119, 5)
) as p(categoria,nombre,descripcion,precio,stock)
join public.categorias c on c.nombre=p.categoria
where not exists(select 1 from public.productos existente where existente.nombre=p.nombre);
commit;
