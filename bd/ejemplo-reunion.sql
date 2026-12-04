-- Escenario ficticio de la reunión. Ejecutar después de cambios.sql y los datos base.
begin;
lock table public.clientes, public.carritos in share row exclusive mode;
do $$
declare mario bigint; pedido bigint; disco bigint; memoria bigint;
begin
 select id into mario from public.clientes where split_part(nombre,' ',1)='Mario' order by id limit 1;
 if mario is null then insert into public.clientes(nombre,email) values('Mario','mario@mitienda.example') returning id into mario; end if;
 if not exists(select 1 from public.clientes where split_part(nombre,' ',1)='Ana') then
 insert into public.clientes(nombre,email) values('Ana','ana@mitienda.example'); end if;
 select id into disco from public.productos where nombre='Disco SSD 1 TB' order by id limit 1;
 select id into memoria from public.productos where nombre='Memoria USB 64 GB' order by id limit 1;
 if disco is null or memoria is null then raise exception 'Carga primero los productos base'; end if;
 if not exists(select 1 from public.carritos c where c.cliente_id=mario and c.estado='comprado'
 and exists(select 1 from public.carrito_productos l where l.carrito_id=c.id and l.producto_id=disco and l.cantidad=1)
 and exists(select 1 from public.carrito_productos l where l.carrito_id=c.id and l.producto_id=memoria and l.cantidad=3)) then
 insert into public.carritos(cliente_id,estado,comprado_en) values(mario,'comprado','2026-11-25 16:30:00+01') returning id into pedido;
 insert into public.carrito_productos(carrito_id,producto_id,cantidad,precio_compra,nombre_compra)
 values(pedido,disco,1,79.90,'Disco SSD 1 TB'),(pedido,memoria,3,9.95,'Memoria USB 64 GB');
 end if;
end $$;
commit;
