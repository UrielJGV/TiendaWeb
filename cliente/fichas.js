// Datos editoriales y fotografías de los modelos del escaparate.
const fichas = {
  "ASUS Vivobook 15": {
    "sku": "F1504VA-BQ529",
    "detalle": "15,6″ Full HD · Sin sistema operativo",
    "foto": "imagenes/asus-0.webp",
    "fuente": "https://www.pccomponentes.com/portatil-asus-vivobook-15-f1504va-bq529-156-intel-core-5-120u-16gb-512gb-ssd-intel-graphics-sin-sistema-operativo"
  },
  "ASUS Zenbook 14 OLED": {
    "sku": "UX3405CA-QD1181",
    "detalle": "Pantalla OLED de 14″ · Sin sistema operativo",
    "foto": "imagenes/asus-1.webp",
    "fuente": "https://www.pccomponentes.com/portatil-asus-zenbook-14-oled-ux3405ca-qd1181-intel-core-ultra-7-255h-16gb-1tb-ssd-arc-140t-sin-so"
  },
  "ASUS TUF Gaming A16": {
    "sku": "FA608UP-QT220",
    "detalle": "Pantalla de 16″ · SSD de 512 GB · Sin sistema operativo",
    "foto": "imagenes/asus-2.webp",
    "fuente": "https://www.pccomponentes.com/portatil-asus-tuf-gaming-a16-fa608up-qt220-16-amd-ryzen-7-260-16gb-512gb-ssd-rtx-5070-sin-sistema-operativo"
  },
  "ASUS ROG Strix G16": {
    "sku": "G614JI-N3163",
    "detalle": "Pantalla de 16″ · SSD de 1 TB",
    "foto": "imagenes/asus-3.webp",
    "fuente": "https://www.pccomponentes.com/asus-rog-strix-g16-g614ji-n3163-intel-core-i7-13650hx-32gb-1tb-ssd-rtx-4070-16"
  },
  "ASUS ExpertBook P1": {
    "sku": "P1503CVA-S73024X",
    "detalle": "Pantalla de 15,6″ · Windows 11 Pro",
    "foto": "imagenes/asus-4.webp",
    "fuente": "https://www.pccomponentes.com/portatil-asus-expertbook-p1-p1503cva-s73024x-15-6-intel-core-3-100u-8gb-256gb-ssd-intel-graphics-windows-11-pro"
  },
  "ASUS Vivobook Go 15": {
    "sku": "E1504FA-BQ5080W",
    "detalle": "Pantalla de 15,6″ · Windows 11 Home",
    "foto": "imagenes/asus-5.webp",
    "fuente": "https://www.pccomponentes.com/portatil-asus-vivobook-go-15-e1504fa-bq5080w-15-6-amd-ryzen-5-7520u-8gb-512gb-ssd-windows-11-home"
  },
  "ASUS NUC 15 Pro": {
    "sku": "RNUC15CRKU5063C2",
    "detalle": "Mini PC · Windows 11 Pro · Wi-Fi 7",
    "foto": "imagenes/asus-6.webp",
    "fuente": "https://www.pccomponentes.com/mini-pc-asus-nuc-rnuc15crku5063c2-intel-core-ultra-5-225h-16gb-512gb-ssd-intel-arc-130t-windows-11-pro-wi-fi-7"
  },
  "ASUS ExpertCenter D5 SFF": {
    "sku": "D501SER-514500021X",
    "detalle": "Sobremesa compacto · Windows 11 Pro",
    "foto": "imagenes/asus-7.webp",
    "fuente": "https://www.pccomponentes.com/ordenador-sobremesa-asus-expertcenter-d5-sff-d501ser-514500021x-intel-core-i5-14500-16gb-512gb-ssd-windows-11-pro ; rewritten summary of https://www.pccomponentes.com/asus-expertcenter-d5-sff-d501ser-514500021x-intel-core-i5-14500-16gb-512gb-ssd-windows-11-pro"
  },
  "ASUS ROG G700": {
    "sku": "G700TF-7265KF0700",
    "detalle": "Torre gaming · SSD de 1 TB · Sin sistema operativo",
    "foto": "imagenes/asus-8.webp",
    "fuente": "https://www.pccomponentes.com/pc-asus-rog-g700-g700tf-7265kf0700-intel-core-ultra-7-265kf-32gb-1tb-ssd-rtx-5070-sin-so-wi-fi-6"
  },
  "ASUS V400 All-in-One": {
    "sku": "V440VAK-WPC0550",
    "detalle": "Ordenador todo en uno de 23,8″",
    "foto": "imagenes/asus-9.webp",
    "fuente": "https://www.pccomponentes.com/asus-v400-aio-v440vak-wpc0550-intel-core-i5-13420h-16gb-512gb-ssd-238"
  },
  "ASUS ProArt Display 27": {
    "sku": "PA278QV",
    "detalle": "Monitor de escritorio para edición y diseño",
    "foto": "imagenes/asus-10.webp",
    "fuente": "https://www.pccomponentes.com/asus-proart-pa278qv-27-led-ips-qhd?awc=20982_1787200880_b202ffd66783e3eb35c3cfffd41d061c&sv1=affiliate&sv_campaign_id=366495"
  },
  "ASUS TUF Gaming 24": {
    "sku": "VG249Q3A",
    "detalle": "Panel Fast IPS · FreeSync Premium",
    "foto": "imagenes/asus-11.webp",
    "fuente": "https://www.pccomponentes.com/monitor-asus-tuf-gaming-vg249q3a-23-8-led-fast-ips-fullhd-180hz-freesync-premium"
  },
  "ASUS ROG Harpe Ace": {
    "sku": "Aim Lab Edition",
    "detalle": "Acabado negro · Diseño para juegos",
    "foto": "imagenes/asus-12.webp",
    "fuente": "https://www.pccomponentes.com/asus-rog-harpe-ace-aim-lab-edition-raton-gaming-inalambrico-36000-dpi-negro"
  },
  "ASUS ROG Strix Scope II 96": {
    "sku": "Wireless · QWERTZ",
    "detalle": "Distribución alemana QWERTZ · Formato 96 %",
    "foto": "imagenes/asus-13.webp",
    "fuente": "https://www.pccomponentes.com/teclado-asus-rog-strix-scope-ii-96-mecanico-inalambrico-rgb-aleman-qwertz"
  },
  "ASUS ROG Pelta": {
    "sku": "White",
    "detalle": "Conexión por cable o inalámbrica · Color blanco",
    "foto": "imagenes/asus-14.webp",
    "fuente": "https://www.pccomponentes.com/auriculares-asus-rog-pelta-inalambricos-y-con-cable-bluetooth-gaming-con-retroiluminacion-multicolor-blancos"
  },
  "ASUS RT-AX57": {
    "sku": "AX3000",
    "detalle": "Puertos Gigabit Ethernet · MU-MIMO",
    "foto": "imagenes/asus-15.webp",
    "fuente": "https://www.pccomponentes.com/asus-rt-ax57-router-inalambrico-wifi-6-gigabit-ethernet-doble-banda-mu-mimo"
  },
  "ASUS USB-AX56": {
    "sku": "AX1800",
    "detalle": "Conectividad inalámbrica para un ordenador",
    "foto": "imagenes/asus-16.webp",
    "fuente": "https://www.pccomponentes.com/asus-usb-ax56-adaptador-wifi-6-usb-doble-banda-ax1800"
  },
  "ASUS TUF Gaming AX3000 V2": {
    "sku": "AX3000 V2",
    "detalle": "Red doméstica con MU-MIMO y VPN",
    "foto": "imagenes/asus-17.webp",
    "fuente": "https://www.pccomponentes.com/asus-tuf-gaming-ax3000-v2-router-wifi-6-doble-banda-ax3000-aimesh-ovpn-mu-mimo"
  },
  "Logitech G502 HERO": {
    "sku": "910-005471",
    "detalle": "",
    "foto": "imagenes/pc-0.webp",
    "fuente": "https://www.pccomponentes.com/logitech-g502-hero-raton-gaming-25600dpi",
    "novedad": true
  },
  "Razer DeathAdder Essential": {
    "sku": "RZ01-03850200-R3M1",
    "detalle": "",
    "foto": "imagenes/pc-2.webp",
    "fuente": "https://www.pccomponentes.com/razer-deathadder-essential-raton-gaming-6400-dpi-blanco",
    "novedad": true
  },
  "Logitech M185": {
    "sku": "910-002235",
    "detalle": "",
    "foto": "imagenes/pc-3.webp",
    "fuente": "https://www.pccomponentes.com/logitech-m185-raton-inalambrico-con-mini-receptor-usb-bateria-12-meses-ambidiestro-1000dpi-gris",
    "novedad": true
  },
  "Logitech K120 QWERTZ": {
    "sku": "920-002489",
    "detalle": "",
    "foto": "imagenes/pc-5.webp",
    "fuente": "https://www.pccomponentes.com/teclado-logitech-k120-de-membrana-completo-usb-alambrico-qwertz-negro",
    "novedad": true
  },
  "Corsair K55 RGB PRO": {
    "sku": "CH-9226765-ES",
    "detalle": "",
    "foto": "imagenes/pc-6.webp",
    "fuente": "https://www.pccomponentes.com/corsair-k55-rgb-pro-teclado-gaming-retroiluminado-negro",
    "novedad": true
  },
  "Logitech MK270": {
    "sku": "920-004513",
    "detalle": "",
    "foto": "imagenes/pc-7.webp",
    "fuente": "https://www.pccomponentes.com/logitech-mk270-combo-teclado-y-raton-inalambrico-para-windows-raton-compacto-8-teclas-multimedia",
    "novedad": true
  },
  "Logitech Brio 100": {
    "sku": "960-001617",
    "detalle": "",
    "foto": "imagenes/pc-9.webp",
    "fuente": "https://www.pccomponentes.com/logitech-brio-100-webcam-fullhd-blanco",
    "novedad": true
  },
  "Samsung 990 PRO 1 TB": {
    "sku": "MZ-V9P1T0BW",
    "detalle": "",
    "foto": "imagenes/pc-10.webp",
    "fuente": "https://www.pccomponentes.com/disco-duro-samsung-990-pro-1tb-disco-ssd-7450mb-s-nvme-pcie-4-0-m-2-gen4",
    "novedad": true
  },
  "Crucial BX500 480 GB": {
    "sku": "CT480BX500SSD1",
    "detalle": "",
    "foto": "imagenes/pc-12.webp",
    "fuente": "https://www.pccomponentes.com/crucial-bx500-ssd-480gb-3d-nand-sata3",
    "novedad": true
  },
  "Samsung T7 Shield 1 TB": {
    "sku": "MU-PE1T0R/EU",
    "detalle": "",
    "foto": "imagenes/pc-13.webp",
    "fuente": "https://www.pccomponentes.com/samsung-t7-shield-disco-duro-ssd-1tb-usb-c-azul",
    "novedad": true
  },
  "SanDisk Ultra Flair 128 GB": {
    "sku": "217467",
    "detalle": "",
    "foto": "imagenes/pc-14.webp",
    "fuente": "https://www.pccomponentes.com/sandisk-ultra-flair-128gb-usb-3-0",
    "novedad": true
  },
  "Seagate Expansion Portable 2 TB": {
    "sku": "STKM2000400",
    "detalle": "",
    "foto": "imagenes/pc-15.webp",
    "fuente": "https://www.pccomponentes.com/seagate-expansion-disco-duro-externo-2-5-2tb-usb-3-0",
    "novedad": true
  },
  "TP-Link RE300": {
    "sku": "RE300",
    "detalle": "",
    "foto": "imagenes/pc-17.webp",
    "fuente": "https://www.pccomponentes.com/tp-link-re300-ac1200-repetidor-wifi-amplificador-doble-banda",
    "novedad": true
  },
  "Creative Pebble V2": {
    "sku": "51MF1695AA000",
    "detalle": "",
    "foto": "imagenes/pc-20.webp",
    "fuente": "https://www.pccomponentes.com/creative-pebble-v2-altavoces-2-0-usb-c-negros",
    "novedad": true
  },
  "HyperX Cloud Stinger 2": {
    "sku": "519T1AA",
    "detalle": "",
    "foto": "imagenes/pc-21.webp",
    "fuente": "https://www.pccomponentes.com/hyperx-cloud-stinger-2-auriculares-gaming-multiplataforma-negros",
    "novedad": true
  },
  "Logitech G435 LIGHTSPEED": {
    "sku": "981-001050",
    "detalle": "",
    "foto": "imagenes/pc-22.webp",
    "fuente": "https://www.pccomponentes.com/logitech-g435-lightspeed-auriculares-gaming-inalambricos-negros",
    "novedad": true
  },
  "AOC 24G4X": {
    "sku": "24G4X",
    "detalle": "",
    "foto": "imagenes/pc-24.webp",
    "fuente": "https://www.pccomponentes.com/monitor-aoc-24g4x-23-8-led-fast-ips-fullhd-180hz-g-sync-compatible",
    "novedad": true
  },
  "BenQ GW2490T": {
    "sku": "9H.LMJLJ.LBE",
    "detalle": "",
    "foto": "imagenes/pc-25.webp",
    "fuente": "https://www.pccomponentes.com/monitor-benq-eye-care-gw2490t-23-8-led-ips-fullhd-100hz",
    "novedad": true
  },
  "Corsair 4000D AIRFLOW": {
    "sku": "CC-9011200-WW",
    "detalle": "",
    "foto": "imagenes/pc-28.webp",
    "fuente": "https://www.pccomponentes.com/corsair-4000d-airflow-cristal-templado-usb-31-negra",
    "novedad": true
  },
  "AMD Ryzen 5 7600X": {
    "sku": "100-100000593WOF",
    "detalle": "",
    "foto": "imagenes/pc-29.webp",
    "fuente": "https://www.pccomponentes.com/procesador-amd-ryzen-5-7600x-4-7-ghz-box-sin-ventilador",
    "novedad": true
  },
  "Intel Core i5-12400F": {
    "sku": "BX8071512400F",
    "detalle": "",
    "foto": "imagenes/pc-30.webp",
    "fuente": "https://www.pccomponentes.com/procesador-intel-core-i5-12400f-2-5-ghz",
    "novedad": true
  },
  "Cooler Master Hyper 212 Black Edition": {
    "sku": "RR-212S-20PK-R1",
    "detalle": "",
    "foto": "imagenes/pc-31.webp",
    "fuente": "https://www.pccomponentes.com/cooler-master-hyper-212-black-edition",
    "novedad": true
  },
  "Corsair RM750e": {
    "sku": "CP-9020262-EU",
    "detalle": "",
    "foto": "imagenes/pc-33.webp",
    "fuente": "https://www.pccomponentes.com/corsair-rme-series-rm750e-750w-80-plus-gold-modular",
    "novedad": true
  },
  "AMD Ryzen 7 7700X": {
    "sku": "100-100000591WOF",
    "detalle": "",
    "foto": "imagenes/pc-34.webp",
    "fuente": "https://www.pccomponentes.com/procesador-amd-ryzen-7-7700x-4-5-ghz-box-sin-ventilador",
    "novedad": true
  },
  "MSI B550-A PRO": {
    "sku": "911-7C56-06S",
    "detalle": "",
    "foto": "imagenes/pc-35.webp",
    "fuente": "https://www.pccomponentes.com/placa-base-msi-b550-a-pro-b550-am4-ddr4-atx-gigabit-lan-m-2-crossfirex",
    "novedad": true
  }
};
