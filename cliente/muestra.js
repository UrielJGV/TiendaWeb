const muestraInicial = {
  "categorias": [
    {
      "id": 1,
      "nombre": "Periféricos"
    },
    {
      "id": 2,
      "nombre": "Almacenamiento"
    },
    {
      "id": 3,
      "nombre": "Audio"
    },
    {
      "id": 4,
      "nombre": "Accesorios"
    },
    {
      "id": 5,
      "nombre": "Portátiles"
    },
    {
      "id": 6,
      "nombre": "Sobremesa"
    },
    {
      "id": 7,
      "nombre": "Monitores"
    },
    {
      "id": 8,
      "nombre": "Redes"
    },
    {
      "id": 9,
      "nombre": "Componentes"
    }
  ],
  "productos": [
    {
      "id": 1,
      "categoria_id": 1,
      "nombre": "Ratón inalámbrico",
      "descripcion": "Ratón óptico de 2,4 GHz con receptor USB.",
      "precio": 19.9,
      "stock": 8
    },
    {
      "id": 2,
      "categoria_id": 1,
      "nombre": "Teclado mecánico",
      "descripcion": "Interruptores rojos y retroiluminación.",
      "precio": 59.9,
      "stock": 5
    },
    {
      "id": 3,
      "categoria_id": 1,
      "nombre": "Monitor 24 pulgadas",
      "descripcion": "Full HD, panel IPS a 75 Hz.",
      "precio": 139,
      "stock": 4
    },
    {
      "id": 4,
      "categoria_id": 1,
      "nombre": "Webcam Full HD",
      "descripcion": "1080p con micrófono integrado.",
      "precio": 34.5,
      "stock": 6
    },
    {
      "id": 5,
      "categoria_id": 2,
      "nombre": "Disco SSD 1 TB",
      "descripcion": "NVMe M.2, hasta 3500 MB/s.",
      "precio": 79.9,
      "stock": 7
    },
    {
      "id": 6,
      "categoria_id": 2,
      "nombre": "Memoria USB 64 GB",
      "descripcion": "USB 3.2 con tapa.",
      "precio": 9.95,
      "stock": 15
    },
    {
      "id": 7,
      "categoria_id": 2,
      "nombre": "Disco externo 2 TB",
      "descripcion": "USB-C, formato de 2,5 pulgadas.",
      "precio": 74,
      "stock": 0
    },
    {
      "id": 8,
      "categoria_id": 3,
      "nombre": "Auriculares con micro",
      "descripcion": "Diadema con cable USB.",
      "precio": 29.9,
      "stock": 9
    },
    {
      "id": 9,
      "categoria_id": 3,
      "nombre": "Altavoces 2.0",
      "descripcion": "20 W con conexión jack.",
      "precio": 24.5,
      "stock": 4
    },
    {
      "id": 10,
      "categoria_id": 3,
      "nombre": "Micrófono USB",
      "descripcion": "Cardioide, para clases y streaming.",
      "precio": 49,
      "stock": 3
    },
    {
      "id": 11,
      "categoria_id": 4,
      "nombre": "Alfombrilla XL",
      "descripcion": "90 × 40 cm con base antideslizante.",
      "precio": 14.9,
      "stock": 12
    },
    {
      "id": 12,
      "categoria_id": 4,
      "nombre": "Soporte para portátil",
      "descripcion": "Aluminio, altura regulable.",
      "precio": 27.5,
      "stock": 5
    },
    {
      "id": 13,
      "categoria_id": 5,
      "nombre": "ASUS Vivobook 15",
      "descripcion": "Core 5 120U · 16 GB · SSD de 512 GB",
      "precio": 439,
      "stock": 9
    },
    {
      "id": 14,
      "categoria_id": 5,
      "nombre": "ASUS Zenbook 14 OLED",
      "descripcion": "Core Ultra 7 255H · 16 GB · SSD de 1 TB",
      "precio": 999,
      "stock": 6
    },
    {
      "id": 15,
      "categoria_id": 5,
      "nombre": "ASUS TUF Gaming A16",
      "descripcion": "Ryzen 7 260 · 16 GB · GeForce RTX 5070",
      "precio": 1449,
      "stock": 7
    },
    {
      "id": 16,
      "categoria_id": 5,
      "nombre": "ASUS ROG Strix G16",
      "descripcion": "Core i7-13650HX · 32 GB · GeForce RTX 4070",
      "precio": 2049,
      "stock": 3
    },
    {
      "id": 17,
      "categoria_id": 5,
      "nombre": "ASUS ExpertBook P1",
      "descripcion": "Core 3 100U · 8 GB · SSD de 256 GB",
      "precio": 579,
      "stock": 12
    },
    {
      "id": 18,
      "categoria_id": 5,
      "nombre": "ASUS Vivobook Go 15",
      "descripcion": "Ryzen 5 7520U · 8 GB · SSD de 512 GB",
      "precio": 489,
      "stock": 8
    },
    {
      "id": 19,
      "categoria_id": 6,
      "nombre": "ASUS NUC 15 Pro",
      "descripcion": "Core Ultra 5 225H · 16 GB · SSD de 512 GB",
      "precio": 1069,
      "stock": 7
    },
    {
      "id": 20,
      "categoria_id": 6,
      "nombre": "ASUS ExpertCenter D5 SFF",
      "descripcion": "Core i5-14500 · 16 GB · SSD de 512 GB",
      "precio": 939,
      "stock": 5
    },
    {
      "id": 21,
      "categoria_id": 6,
      "nombre": "ASUS ROG G700",
      "descripcion": "Core Ultra 7 265KF · 32 GB · GeForce RTX 5070",
      "precio": 2279,
      "stock": 3
    },
    {
      "id": 22,
      "categoria_id": 6,
      "nombre": "ASUS V400 All-in-One",
      "descripcion": "Core i5-13420H · 16 GB · SSD de 512 GB",
      "precio": 749,
      "stock": 4
    },
    {
      "id": 23,
      "categoria_id": 7,
      "nombre": "ASUS ProArt Display 27",
      "descripcion": "27″ · Panel IPS · Resolución QHD",
      "precio": 229,
      "stock": 8
    },
    {
      "id": 24,
      "categoria_id": 7,
      "nombre": "ASUS TUF Gaming 24",
      "descripcion": "23,8″ · Full HD · 180 Hz",
      "precio": 329,
      "stock": 5
    },
    {
      "id": 25,
      "categoria_id": 1,
      "nombre": "ASUS ROG Harpe Ace",
      "descripcion": "Ratón inalámbrico · Sensor de 36 000 ppp",
      "precio": 76.9,
      "stock": 11
    },
    {
      "id": 26,
      "categoria_id": 1,
      "nombre": "ASUS ROG Strix Scope II 96",
      "descripcion": "Teclado mecánico · Inalámbrico · RGB",
      "precio": 279,
      "stock": 5
    },
    {
      "id": 27,
      "categoria_id": 3,
      "nombre": "ASUS ROG Pelta",
      "descripcion": "Auriculares con micrófono · Bluetooth",
      "precio": 89,
      "stock": 7
    },
    {
      "id": 28,
      "categoria_id": 8,
      "nombre": "ASUS RT-AX57",
      "descripcion": "Router Wi-Fi 6 · Doble banda",
      "precio": 87.9,
      "stock": 8
    },
    {
      "id": 29,
      "categoria_id": 8,
      "nombre": "ASUS USB-AX56",
      "descripcion": "Adaptador USB · Wi-Fi 6 de doble banda",
      "precio": 62.9,
      "stock": 12
    },
    {
      "id": 30,
      "categoria_id": 8,
      "nombre": "ASUS TUF Gaming AX3000 V2",
      "descripcion": "Router Wi-Fi 6 · Doble banda · AiMesh",
      "precio": 119,
      "stock": 5
    },
    {
      "id": 1000,
      "categoria_id": 1,
      "nombre": "Logitech G502 HERO",
      "descripcion": "Ratón gaming con sensor de 25.600 DPI.",
      "precio": 39.95,
      "stock": 5
    },
    {
      "id": 1002,
      "categoria_id": 1,
      "nombre": "Razer DeathAdder Essential",
      "descripcion": "Ratón óptico blanco de 6.400 DPI.",
      "precio": 22.95,
      "stock": 7
    },
    {
      "id": 1003,
      "categoria_id": 1,
      "nombre": "Logitech M185",
      "descripcion": "Ratón ambidiestro con receptor USB compacto.",
      "precio": 12.95,
      "stock": 8
    },
    {
      "id": 1005,
      "categoria_id": 1,
      "nombre": "Logitech K120 QWERTZ",
      "descripcion": "Teclado de membrana con cable USB y distribución QWERTZ.",
      "precio": 16.95,
      "stock": 10
    },
    {
      "id": 1006,
      "categoria_id": 1,
      "nombre": "Corsair K55 RGB PRO",
      "descripcion": "Teclado gaming negro con retroiluminación RGB.",
      "precio": 54.95,
      "stock": 11
    },
    {
      "id": 1007,
      "categoria_id": 1,
      "nombre": "Logitech MK270",
      "descripcion": "Conjunto de teclado y ratón inalámbricos.",
      "precio": 29.95,
      "stock": 12
    },
    {
      "id": 1009,
      "categoria_id": 1,
      "nombre": "Logitech Brio 100",
      "descripcion": "Webcam blanca para videollamadas en Full HD.",
      "precio": 39.95,
      "stock": 14
    },
    {
      "id": 1010,
      "categoria_id": 2,
      "nombre": "Samsung 990 PRO 1 TB",
      "descripcion": "SSD NVMe PCIe 4.0 en formato M.2, hasta 7.450 MB/s de lectura.",
      "precio": 159.95,
      "stock": 15
    },
    {
      "id": 1012,
      "categoria_id": 2,
      "nombre": "Crucial BX500 480 GB",
      "descripcion": "SSD SATA de 2,5 pulgadas para ampliar el almacenamiento.",
      "precio": 44.95,
      "stock": 6
    },
    {
      "id": 1013,
      "categoria_id": 2,
      "nombre": "Samsung T7 Shield 1 TB",
      "descripcion": "SSD externo azul con conexión USB-C.",
      "precio": 129.95,
      "stock": 7
    },
    {
      "id": 1014,
      "categoria_id": 2,
      "nombre": "SanDisk Ultra Flair 128 GB",
      "descripcion": "Memoria USB 3.0 con carcasa metálica.",
      "precio": 16.95,
      "stock": 8
    },
    {
      "id": 1015,
      "categoria_id": 2,
      "nombre": "Seagate Expansion Portable 2 TB",
      "descripcion": "Disco duro externo de 2 TB con conexión USB.",
      "precio": 79.95,
      "stock": 9
    },
    {
      "id": 1017,
      "categoria_id": 8,
      "nombre": "TP-Link RE300",
      "descripcion": "Repetidor Wi-Fi AC1200 de doble banda.",
      "precio": 37.95,
      "stock": 11
    },
    {
      "id": 1020,
      "categoria_id": 3,
      "nombre": "Creative Pebble V2",
      "descripcion": "Pareja de altavoces de escritorio con alimentación USB-C.",
      "precio": 29.95,
      "stock": 14
    },
    {
      "id": 1021,
      "categoria_id": 3,
      "nombre": "HyperX Cloud Stinger 2",
      "descripcion": "Auriculares gaming negros con micrófono.",
      "precio": 44.95,
      "stock": 15
    },
    {
      "id": 1022,
      "categoria_id": 3,
      "nombre": "Logitech G435 LIGHTSPEED",
      "descripcion": "Auriculares gaming inalámbricos en negro.",
      "precio": 64.95,
      "stock": 5
    },
    {
      "id": 1024,
      "categoria_id": 7,
      "nombre": "AOC 24G4X",
      "descripcion": "Monitor gaming de 23,8 pulgadas con panel Fast IPS Full HD a 180 Hz.",
      "precio": 139.95,
      "stock": 7
    },
    {
      "id": 1025,
      "categoria_id": 7,
      "nombre": "BenQ GW2490T",
      "descripcion": "Monitor IPS de 23,8 pulgadas, Full HD y 100 Hz.",
      "precio": 149.95,
      "stock": 8
    },
    {
      "id": 1028,
      "categoria_id": 9,
      "nombre": "Corsair 4000D AIRFLOW",
      "descripcion": "Caja de PC negra con lateral de cristal templado.",
      "precio": 99.95,
      "stock": 11
    },
    {
      "id": 1029,
      "categoria_id": 9,
      "nombre": "AMD Ryzen 5 7600X",
      "descripcion": "Procesador de sobremesa AM5 con frecuencia base de 4,7 GHz.",
      "precio": 199.95,
      "stock": 12
    },
    {
      "id": 1030,
      "categoria_id": 9,
      "nombre": "Intel Core i5-12400F",
      "descripcion": "Procesador de sobremesa con frecuencia base de 2,5 GHz. Requiere gráfica dedicada.",
      "precio": 139.95,
      "stock": 13
    },
    {
      "id": 1031,
      "categoria_id": 9,
      "nombre": "Cooler Master Hyper 212 Black Edition",
      "descripcion": "Disipador de torre para refrigerar el procesador por aire.",
      "precio": 39.95,
      "stock": 14
    },
    {
      "id": 1033,
      "categoria_id": 9,
      "nombre": "Corsair RM750e",
      "descripcion": "Fuente modular de 750 W con certificación 80 PLUS Gold.",
      "precio": 109.95,
      "stock": 5
    },
    {
      "id": 1034,
      "categoria_id": 9,
      "nombre": "AMD Ryzen 7 7700X",
      "descripcion": "Procesador de sobremesa AM5 con frecuencia base de 4,5 GHz.",
      "precio": 249.95,
      "stock": 6
    },
    {
      "id": 1035,
      "categoria_id": 9,
      "nombre": "MSI B550-A PRO",
      "descripcion": "Placa base ATX con socket AM4, memoria DDR4 y ranuras M.2.",
      "precio": 119.95,
      "stock": 7
    }
  ],
  "clientes": [
    {
      "id": 1,
      "nombre": "Lucía Martín",
      "email": "cliente1@example.test"
    },
    {
      "id": 2,
      "nombre": "Pablo Ruiz",
      "email": "cliente2@example.test"
    },
    {
      "id": 3,
      "nombre": "Nora Gil",
      "email": "cliente3@example.test"
    },
    {
      "id": 4,
      "nombre": "Álex Vega",
      "email": "cliente4@example.test"
    },
    {
      "id": 5,
      "nombre": "Mario"
    },
    {
      "id": 6,
      "nombre": "Ana"
    }
  ],
  "carritos": {
    "1": {
      "1": 2,
      "11": 1
    },
    "2": {
      "2": 1,
      "6": 2
    }
  },
  "pedidos": [
    {
      "id": 100,
      "cliente": 5,
      "comprado_en": "2026-11-25T15:30:00Z",
      "carrito_productos": [
        {
          "producto_id": 5,
          "cantidad": 1,
          "precio_compra": 79.9,
          "nombre_compra": "Disco SSD 1 TB"
        },
        {
          "producto_id": 6,
          "cantidad": 3,
          "precio_compra": 9.95,
          "nombre_compra": "Memoria USB 64 GB"
        }
      ]
    }
  ],
  "notas": []
};
