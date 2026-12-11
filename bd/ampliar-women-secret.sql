insert into public.ofertas_preventa (id,nombre,tipo,detalle,precio_centimos,digital,imagen,posicion,talla) values
('ws-3-S','Tanga de hilo de encaje · Negro · S','Women’secret','Negro',895,false,'ws-3.webp',null,'S'),
('ws-3-M','Tanga de hilo de encaje · Negro · M','Women’secret','Negro',895,false,'ws-3.webp',null,'M'),
('ws-3-L','Tanga de hilo de encaje · Negro · L','Women’secret','Negro',895,false,'ws-3.webp',null,'L'),
('ws-4-S','Tanga de terciopelo y encaje · Marrón · S','Women’secret','Marrón',1095,false,'ws-4.webp',null,'S'),
('ws-4-M','Tanga de terciopelo y encaje · Marrón · M','Women’secret','Marrón',1095,false,'ws-4.webp',null,'M'),
('ws-4-L','Tanga de terciopelo y encaje · Marrón · L','Women’secret','Marrón',1095,false,'ws-4.webp',null,'L'),
('ws-5-S','Pack de 3 tangas de algodón con logo · Multicolor · S','Women’secret','Multicolor',1895,false,'ws-5.webp',null,'S'),
('ws-5-M','Pack de 3 tangas de algodón con logo · Multicolor · M','Women’secret','Multicolor',1895,false,'ws-5.webp',null,'M'),
('ws-5-L','Pack de 3 tangas de algodón con logo · Multicolor · L','Women’secret','Multicolor',1895,false,'ws-5.webp',null,'L')
on conflict (id) do nothing;
