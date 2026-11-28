(function () {
  'use strict';
  var FORM_ENDPOINT = '';
  var isTouch = window.matchMedia('(pointer: coarse)').matches;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let CARS = [
  {
    "id": "porsche-911-carrera-2026",
    "brand": "Porsche",
    "model": "911 GT3 RS",
    "year": 2025,
    "engineVolume": 4.0,
    "horsePower": 518,
    "transmission": "Dual-Clutch",
    "drivetrain": "RWD",
    "mileage": 0,
    "price": 241300,
    "priceIsFrom": false,
    "features": [
      "Sport Chrono Package",
      "PASM Adaptive Suspension"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/porsche-911-carrera-2026.webp"
    ]
  },
  {
    "id": "porsche-cayenne-coupe-2026",
    "brand": "Porsche",
    "model": "Cayenne Coupe",
    "year": 2026,
    "engineVolume": 3.0,
    "horsePower": 348,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 1200,
    "price": 106800,
    "priceIsFrom": false,
    "features": [
      "Panoramic Roof",
      "Air Suspension"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/porsche-cayenne-coupe-2026.webp"
    ]
  },
  {
    "id": "bmw-m4-competition-2025",
    "brand": "BMW",
    "model": "M4 Competition",
    "year": 2025,
    "engineVolume": 3.0,
    "horsePower": 523,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 2100,
    "price": 94200,
    "priceIsFrom": false,
    "features": [
      "M Carbon Exterior",
      "Laserlight Headlamps"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/bmw-m4-competition-2025.webp"
    ]
  },
  {
    "id": "bmw-x5-m60i-2026",
    "brand": "BMW",
    "model": "X5 M60i",
    "year": 2026,
    "engineVolume": 4.4,
    "horsePower": 523,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 98500,
    "priceIsFrom": false,
    "features": [
      "Executive Package",
      "Bowers & Wilkins Audio"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/bmw-x5-m60i-2026.webp"
    ]
  },
  {
    "id": "mercedes-amg-gt-2025",
    "brand": "Mercedes-AMG",
    "model": "GT 63 Coupe",
    "year": 2025,
    "engineVolume": 4.0,
    "horsePower": 577,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 1400,
    "price": 179000,
    "priceIsFrom": false,
    "features": [
      "AMG Night Package",
      "Active Ride Control"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/mercedes-amg-gt-2025.webp"
    ]
  },
  {
    "id": "mercedes-benz-s580-2026",
    "brand": "Mercedes-Benz",
    "model": "S 580 4MATIC",
    "year": 2026,
    "engineVolume": 4.0,
    "horsePower": 496,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 138400,
    "priceIsFrom": false,
    "features": [
      "Executive Rear Lounge",
      "Burmester 4D"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/mercedes-benz-s580-2026.webp"
    ]
  },
  {
    "id": "audi-rs6-avant-2025",
    "brand": "Audi",
    "model": "RS 7 Sportback",
    "year": 2025,
    "engineVolume": 4.0,
    "horsePower": 621,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 3200,
    "price": 131900,
    "priceIsFrom": false,
    "features": [
      "Carbon Ceramic Brakes",
      "Dynamic Ride Control"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/audi-rs6-avant-2025.webp"
    ]
  },
  {
    "id": "audi-q8-prestige-2026",
    "brand": "Audi",
    "model": "Q8 S Line",
    "year": 2026,
    "engineVolume": 3.0,
    "horsePower": 335,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 84600,
    "priceIsFrom": false,
    "features": [
      "Bang & Olufsen 3D",
      "HD Matrix LED"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/audi-q8-prestige-2026.webp"
    ]
  },
  {
    "id": "volkswagen-touareg-r-2025",
    "brand": "Volkswagen",
    "model": "Touareg R eHybrid",
    "year": 2025,
    "engineVolume": 3.0,
    "horsePower": 456,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 4800,
    "price": 88400,
    "priceIsFrom": false,
    "features": [
      "IQ.Light Matrix LED",
      "Air Suspension"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/volkswagen-touareg-r-2025.webp"
    ]
  },
  {
    "id": "porsche-taycan-gts-2025",
    "brand": "Porsche",
    "model": "Taycan GTS",
    "year": 2025,
    "engineVolume": null,
    "evSpecs": "97 kWh · Dual Motor · 690 hp",
    "horsePower": 690,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 2900,
    "price": 149500,
    "priceIsFrom": false,
    "features": [
      "Porsche Electric Sport Sound",
      "Rear-Axle Steering"
    ],
    "location": "Germany (EU)",
    "status": "Available to Order",
    "images": [
      "images/cars/porsche-taycan-gts-2025.webp"
    ]
  },
  {
    "id": "cadillac-escalade-v-2026",
    "brand": "Cadillac",
    "model": "Escalade-V",
    "year": 2026,
    "engineVolume": 6.2,
    "horsePower": 682,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 162900,
    "priceIsFrom": false,
    "features": [
      "Super Cruise",
      "AKG Studio Reference 36-Speaker"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/cadillac-escalade-v-2026.webp"
    ]
  },
  {
    "id": "chevrolet-corvette-z06-2025",
    "brand": "Chevrolet",
    "model": "Corvette Z06",
    "year": 2025,
    "engineVolume": 5.5,
    "horsePower": 670,
    "transmission": "Dual-Clutch",
    "drivetrain": "RWD",
    "mileage": 950,
    "price": 138500,
    "priceIsFrom": false,
    "features": [
      "Z07 Performance Package",
      "Carbon Aero"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/chevrolet-corvette-z06-2025.webp"
    ]
  },
  {
    "id": "ford-bronco-raptor-2025",
    "brand": "Ford",
    "model": "Bronco Raptor",
    "year": 2025,
    "engineVolume": 3.0,
    "horsePower": 418,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 1800,
    "price": 94800,
    "priceIsFrom": false,
    "features": [
      "FOX Live Valve Dampers",
      "37-Inch Beadlock"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/ford-bronco-raptor-2025.webp"
    ]
  },
  {
    "id": "ford-f150-raptor-r-2026",
    "brand": "Ford",
    "model": "F-150 Raptor R",
    "year": 2026,
    "engineVolume": 5.2,
    "horsePower": 720,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 0,
    "price": 118900,
    "priceIsFrom": false,
    "features": [
      "Supercharged V8",
      "Recaro Bucket Seats"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/ford-f150-raptor-r-2026.webp"
    ]
  },
  {
    "id": "rivian-r1s-tri-2026",
    "brand": "Rivian",
    "model": "R1S Tri-Motor",
    "year": 2026,
    "engineVolume": null,
    "evSpecs": "141 kWh · Tri-Motor · 850 hp",
    "horsePower": 850,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 108400,
    "priceIsFrom": false,
    "features": [
      "Dynamic Glass Roof",
      "Air Suspension"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/rivian-r1s-tri-2026.webp"
    ]
  },
  {
    "id": "lucid-air-sapphire-2025",
    "brand": "Lucid",
    "model": "Air Grand Touring",
    "year": 2025,
    "engineVolume": null,
    "evSpecs": "112 kWh · Dual Motor · 819 hp",
    "horsePower": 819,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 2200,
    "price": 114000,
    "priceIsFrom": false,
    "features": [
      "512-Mi EPA Range",
      "DreamDrive Pro"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/lucid-air-sapphire-2025.webp"
    ]
  },
  {
    "id": "jeep-grand-wagoneer-2025",
    "brand": "Jeep",
    "model": "Grand Cherokee Summit Reserve",
    "year": 2025,
    "engineVolume": 3.6,
    "horsePower": 375,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 3400,
    "price": 74800,
    "priceIsFrom": false,
    "features": [
      "McIntosh MX1375 Audio",
      "Quadra-Lift Air"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/jeep-grand-wagoneer-2025.webp"
    ]
  },
  {
    "id": "lincoln-navigator-2026",
    "brand": "Lincoln",
    "model": "Navigator Black Label",
    "year": 2026,
    "engineVolume": 3.5,
    "horsePower": 440,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 0,
    "price": 116500,
    "priceIsFrom": false,
    "features": [
      "48-Inch Panoramic Display",
      "Revel Ultima 3D"
    ],
    "location": "Domestic USA",
    "status": "Available to Order",
    "images": [
      "images/cars/lincoln-navigator-2026.webp"
    ]
  },
  {
    "id": "range-rover-autobiography-2026",
    "brand": "Land Rover",
    "model": "Range Rover Autobiography",
    "year": 2026,
    "engineVolume": 4.4,
    "horsePower": 523,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 176500,
    "priceIsFrom": false,
    "features": [
      "SV Bespoke Leather",
      "Meridian Signature Audio"
    ],
    "location": "United Kingdom",
    "status": "Available to Order",
    "images": [
      "images/cars/range-rover-autobiography-2026.webp"
    ]
  },
  {
    "id": "defender-110-v8-2025",
    "brand": "Land Rover",
    "model": "Defender 110 V8",
    "year": 2025,
    "engineVolume": 5.0,
    "horsePower": 518,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 2600,
    "price": 119800,
    "priceIsFrom": false,
    "features": [
      "Carpathian Satin Film",
      "Electronic Air Suspension"
    ],
    "location": "United Kingdom",
    "status": "Available to Order",
    "images": [
      "images/cars/defender-110-v8-2025.webp"
    ]
  },
  {
    "id": "aston-martin-db12-2025",
    "brand": "Aston Martin",
    "model": "DB12 Coupe",
    "year": 2025,
    "engineVolume": 4.0,
    "horsePower": 671,
    "transmission": "Automatic",
    "drivetrain": "RWD",
    "mileage": 1100,
    "price": 254000,
    "priceIsFrom": false,
    "features": [
      "Bowers & Wilkins Audio",
      "Carbon Ceramic Brakes"
    ],
    "location": "United Kingdom",
    "status": "Available to Order",
    "images": [
      "images/cars/aston-martin-db12-2025.webp"
    ]
  },
  {
    "id": "bentley-continental-gt-2025",
    "brand": "Bentley",
    "model": "Continental GT Speed",
    "year": 2025,
    "engineVolume": 4.0,
    "horsePower": 771,
    "transmission": "Dual-Clutch",
    "drivetrain": "AWD",
    "mileage": 1500,
    "price": 318000,
    "priceIsFrom": false,
    "features": [
      "Rotating Display",
      "Naim for Bentley"
    ],
    "location": "United Kingdom",
    "status": "Available to Order",
    "images": [
      "images/cars/bentley-continental-gt-2025.webp"
    ]
  },
  {
    "id": "jaguar-f-type-r75-2024",
    "brand": "Jaguar",
    "model": "F-Type R75",
    "year": 2024,
    "engineVolume": 5.0,
    "horsePower": 575,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 4100,
    "price": 112500,
    "priceIsFrom": false,
    "features": [
      "Windsor Leather Performance",
      "Switchable Active Exhaust"
    ],
    "location": "United Kingdom",
    "status": "Available to Order",
    "images": [
      "images/cars/jaguar-f-type-r75-2024.webp"
    ]
  },
  {
    "id": "mini-jcw-countryman-2026",
    "brand": "MINI",
    "model": "John Cooper Works Hardtop",
    "year": 2025,
    "engineVolume": 2.0,
    "horsePower": 228,
    "transmission": "Dual-Clutch",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 44900,
    "priceIsFrom": false,
    "features": [
      "OLED Circular Display",
      "Harman Kardon Audio"
    ],
    "location": "United Kingdom",
    "status": "Available to Order",
    "images": [
      "images/cars/mini-jcw-countryman-2026.webp"
    ]
  },
  {
    "id": "mercedes-g63-amg-2026",
    "brand": "Mercedes-AMG",
    "model": "G 63 Manufaktur",
    "year": 2026,
    "engineVolume": 4.0,
    "horsePower": 577,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 224000,
    "priceIsFrom": false,
    "features": [
      "Desert Sand Manufaktur",
      "AMG Performance Exhaust"
    ],
    "location": "Dubai (UAE)",
    "status": "Available to Order",
    "images": [
      "images/cars/mercedes-g63-amg-2026.webp"
    ]
  },
  {
    "id": "lamborghini-urus-se-2026",
    "brand": "Lamborghini",
    "model": "Urus SE",
    "year": 2026,
    "engineVolume": 4.0,
    "horsePower": 789,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 289000,
    "priceIsFrom": false,
    "features": [
      "Ad Personam Interior",
      "Carbon Ceramic Brakes"
    ],
    "location": "Dubai (UAE)",
    "status": "Available to Order",
    "images": [
      "images/cars/lamborghini-urus-se-2026.webp"
    ]
  },
  {
    "id": "lexus-lx600-vip-2025",
    "brand": "Lexus",
    "model": "LX 600 Ultra Luxury",
    "year": 2025,
    "engineVolume": 3.4,
    "horsePower": 409,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 2400,
    "price": 134800,
    "priceIsFrom": false,
    "features": [
      "4-Seat Executive Lounge",
      "Mark Levinson 25-Speaker"
    ],
    "location": "Dubai (UAE)",
    "status": "Available to Order",
    "images": [
      "images/cars/lexus-lx600-vip-2025.webp"
    ]
  },
  {
    "id": "toyota-land-cruiser-gr-2025",
    "brand": "Toyota",
    "model": "Land Cruiser 300 GR-S",
    "year": 2025,
    "engineVolume": 3.4,
    "horsePower": 409,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 3100,
    "price": 112000,
    "priceIsFrom": false,
    "features": [
      "E-KDSS Suspension",
      "Triple Differential Locks"
    ],
    "location": "Dubai (UAE)",
    "status": "Available to Order",
    "images": [
      "images/cars/toyota-land-cruiser-gr-2025.webp"
    ]
  },
  {
    "id": "rolls-royce-cullinan-2025",
    "brand": "Rolls-Royce",
    "model": "Ghost Black Badge",
    "year": 2025,
    "engineVolume": 6.75,
    "horsePower": 592,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 1600,
    "price": 425000,
    "priceIsFrom": false,
    "features": [
      "Starlight Headliner",
      "Viewing Suite"
    ],
    "location": "Dubai (UAE)",
    "status": "Available to Order",
    "images": [
      "images/cars/rolls-royce-cullinan-2025.webp"
    ]
  },
  {
    "id": "nissan-patrol-nismo-2025",
    "brand": "Nissan",
    "model": "Patrol V6 Twin-Turbo",
    "year": 2025,
    "engineVolume": 3.5,
    "horsePower": 425,
    "transmission": "Automatic",
    "drivetrain": "4WD",
    "mileage": 2800,
    "price": 96500,
    "priceIsFrom": false,
    "features": [
      "Klipsch 12-Speaker Audio",
      "ProPILOT Assist"
    ],
    "location": "Dubai (UAE)",
    "status": "Available to Order",
    "images": [
      "images/cars/nissan-patrol-nismo-2025.webp"
    ]
  },
  {
    "id": "porsche-911-gt3-2025",
    "brand": "Porsche",
    "model": "911 GT3",
    "year": 2025,
    "engineVolume": 4.0,
    "horsePower": 502,
    "transmission": "Manual",
    "drivetrain": "RWD",
    "mileage": 1450,
    "price": 222500,
    "priceIsFrom": false,
    "features": [
      "PCCB Ceramic Brakes",
      "Front Axle Lift"
    ],
    "location": "Switzerland",
    "status": "Available to Order",
    "images": [
      "images/cars/porsche-911-gt3-2025.webp"
    ]
  },
  {
    "id": "ferrari-roma-2024",
    "brand": "Ferrari",
    "model": "Roma Coupe",
    "year": 2024,
    "engineVolume": 3.9,
    "horsePower": 612,
    "transmission": "Dual-Clutch",
    "drivetrain": "RWD",
    "mileage": 1900,
    "price": 272000,
    "priceIsFrom": false,
    "features": [
      "Carbon Driver Zone LED",
      "Magneride Dual Mode"
    ],
    "location": "Switzerland",
    "status": "Available to Order",
    "images": [
      "images/cars/ferrari-roma-2024.webp"
    ]
  },
  {
    "id": "audi-rs-etron-gt-2025",
    "brand": "Audi",
    "model": "R8 V10 Performance",
    "year": 2024,
    "engineVolume": 5.2,
    "horsePower": 602,
    "transmission": "Dual-Clutch",
    "drivetrain": "AWD",
    "mileage": 1700,
    "price": 208900,
    "priceIsFrom": false,
    "features": [
      "Active Suspension",
      "Matte Carbon Roof"
    ],
    "location": "Switzerland",
    "status": "Available to Order",
    "images": [
      "images/cars/audi-rs-etron-gt-2025.webp"
    ]
  },
  {
    "id": "volvo-xc90-ultra-2026",
    "brand": "Volvo",
    "model": "XC60 T8 Polestar Engineered",
    "year": 2025,
    "engineVolume": 2.0,
    "horsePower": 455,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 76900,
    "priceIsFrom": false,
    "features": [
      "Bowers & Wilkins High Fidelity",
      "Orrefors Crystal Shifter"
    ],
    "location": "Switzerland",
    "status": "Available to Order",
    "images": [
      "images/cars/volvo-xc90-ultra-2026.webp"
    ]
  },
  {
    "id": "bmw-m3-touring-2025",
    "brand": "BMW",
    "model": "M3 Competition",
    "year": 2025,
    "engineVolume": 3.0,
    "horsePower": 503,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 2100,
    "price": 93500,
    "priceIsFrom": false,
    "features": [
      "M Carbon Bucket Seats",
      "M Drive Professional"
    ],
    "location": "Switzerland",
    "status": "Available to Order",
    "images": [
      "images/cars/bmw-m3-touring-2025.webp"
    ]
  },
  {
    "id": "genesis-gv80-2026",
    "brand": "Genesis",
    "model": "GV80 3.5T Prestige",
    "year": 2026,
    "engineVolume": 3.5,
    "horsePower": 375,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 81400,
    "priceIsFrom": false,
    "features": [
      "27-Inch OLED Display",
      "Bang & Olufsen Audio"
    ],
    "location": "South Korea",
    "status": "Available to Order",
    "images": [
      "images/cars/genesis-gv80-2026.webp"
    ]
  },
  {
    "id": "genesis-g90-2025",
    "brand": "Genesis",
    "model": "G80 3.5T Sport Prestige",
    "year": 2025,
    "engineVolume": 3.5,
    "horsePower": 375,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 2900,
    "price": 74600,
    "priceIsFrom": false,
    "features": [
      "Power Easy-Close Doors",
      "Rear Executive Lounge"
    ],
    "location": "South Korea",
    "status": "Available to Order",
    "images": [
      "images/cars/genesis-g90-2025.webp"
    ]
  },
  {
    "id": "hyundai-ioniq-5-n-2025",
    "brand": "Hyundai",
    "model": "IONIQ 5 Limited AWD",
    "year": 2025,
    "engineVolume": null,
    "evSpecs": "84 kWh · Dual Motor · 320 hp",
    "horsePower": 320,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 1500,
    "price": 58900,
    "priceIsFrom": false,
    "features": [
      "Vision Roof",
      "BOSE Premium Audio"
    ],
    "location": "South Korea",
    "status": "Available to Order",
    "images": [
      "images/cars/hyundai-ioniq-5-n-2025.webp"
    ]
  },
  {
    "id": "kia-ev9-gt-line-2026",
    "brand": "Kia",
    "model": "EV6 GT-Line AWD",
    "year": 2025,
    "engineVolume": null,
    "evSpecs": "84 kWh · Dual Motor · 320 hp",
    "horsePower": 320,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 56400,
    "priceIsFrom": false,
    "features": [
      "Augmented Reality HUD",
      "Meridian Sound System"
    ],
    "location": "South Korea",
    "status": "Available to Order",
    "images": [
      "images/cars/kia-ev9-gt-line-2026.webp"
    ]
  },
  {
    "id": "kia-telluride-xpro-2026",
    "brand": "Kia",
    "model": "Sorento SX-Prestige X-Pro",
    "year": 2026,
    "engineVolume": 2.5,
    "horsePower": 281,
    "transmission": "Automatic",
    "drivetrain": "AWD",
    "mileage": 0,
    "price": 49800,
    "priceIsFrom": false,
    "features": [
      "Nappa Leather",
      "Dual Sunroof"
    ],
    "location": "South Korea",
    "status": "Available to Order",
    "images": [
      "images/cars/kia-telluride-xpro-2026.webp"
    ]
  }
];
  var PROCESS_LAST_PHOTO = { src: 'images/showcase/handover-keys.webp', alt: 'Concierge key fob presentation on leather console', style: 'object-position: 50% 50%;' };
  var FAQ = [
  {
    "q": "How long does international sourcing and enclosed delivery take?",
    "a": "In-stock domestic allocations arrive in 5–7 business days via enclosed carrier. Custom European, Korean, or Dubai orders average 3–5 weeks port-to-door, with exact dates locked in your purchase agreement."
  },
  {
    "q": "What is included in the turnkey price shown in the catalog?",
    "a": "Every listed price is all-inclusive: vehicle acquisition, 140-point pre-purchase inspection, marine insurance, US customs & EPA/DOT clearance, port handling, and enclosed delivery to Scottsdale, AZ (with nationwide delivery available to all 50 states)."
  },
  {
    "q": "Do I inspect the vehicle before funds are released?",
    "a": "Yes. Our local specialist conducts a full paint-meter, diagnostic, and HD photo/video inspection within 24 hours. Acquisition proceeds only after your written sign-off."
  },
  {
    "q": "How is payment structured and protected?",
    "a": "Transactions are governed by a binding US commercial purchase agreement through Vanguard Bespoke Motors LLC, with milestone escrow options available so pricing never changes mid-transit."
  },
  {
    "q": "Can you source a specific trim or rare spec not shown in the catalog?",
    "a": "Yes — bespoke sourcing is our core specialty. Share your target make, model, exterior/interior spec, and budget, and our desk returns 3–5 verified global allocations within one business day."
  },
  {
    "q": "Which states do you deliver to?",
    "a": "Our flagship showroom and handover lounge is located in Scottsdale, Arizona, and we arrange insured enclosed transport directly to your residence anywhere in the continental United States."
  }
];
  var HERO_PHOTO = 'hero.webp';
  var FLAG_MODE = 'images';
  var DEFAULT_COUNTRY = 'US';
  var COUNTRIES_RAW = [
  "US:United States:1",
  "CA:Canada:1",
  "GB:United Kingdom:44",
  "DE:Germany:49",
  "CH:Switzerland:41",
  "AE:United Arab Emirates:971",
  "FR:France:33",
  "IT:Italy:39",
  "ES:Spain:34",
  "NL:Netherlands:31",
  "SE:Sweden:46",
  "NO:Norway:47",
  "AU:Australia:61",
  "JP:Japan:81",
  "KR:South Korea:82",
  "SG:Singapore:65",
  "MX:Mexico:52",
  "BR:Brazil:55"
];
  var COUNTRIES = COUNTRIES_RAW.map(function (row) {
    var p = row.split(':');
    return { iso: p[0], name: p[1], dial: p[2] };
  });
  function flagEmoji(iso) {
    return iso.toUpperCase().replace(/./g, function (ch) {
      return String.fromCodePoint(127397 + ch.charCodeAt(0));
    });
  }
  function flagHtml(iso) {
    if (FLAG_MODE === 'images') {
      return '<img class="flag-img" src="https://flagcdn.com/w40/' + iso.toLowerCase() +
        '.png" alt="" width="20" height="15" loading="lazy" decoding="async">';
    }
    return '<span class="flag-emoji">' + flagEmoji(iso) + '</span>';
  }
  var BOT_URL = 'catalog.html';
  var FORM_ENDPOINT = '';
  var HOME_LIMIT = 6;
  var CATALOG_LIMIT = CARS.length;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none)').matches;
  function esc(value) {
    if (value === undefined || value === null) return '';
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function onMediaChange(mq, handler) {
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
  }
  function num(value) {
    return new Intl.NumberFormat('en-US').format(value);
  }
  function formatPrice(car) {
    if (!car || typeof car.price !== 'number' || !isFinite(car.price)) return 'Price on Request';
    return '$' + Math.round(car.price).toLocaleString('en-US');
  }
  function carTitle(car) {
    return [car.brand, car.model].filter(Boolean).join(' ').trim() || 'Vehicle';
  }
  function carCategory(car) {
    var place = car.location || 'Other';
    var state = (typeof car.mileage === 'number' && car.mileage === 0) ? 'new' : 'pre-owned';
    return place + ' ' + state;
  }
  function mileageText(car) {
    if (typeof car.mileage !== 'number') return car.mileage ? String(car.mileage) : '';
    return car.mileage === 0 ? 'New · 0 mi' : num(car.mileage) + ' mi';
  }
  function managerLink(car) {
    return 'index.html#request';
  }
  function trapFocus(e, box) {
    if (e.key !== 'Tab' || !box) return;
    var nodes = box.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    var items = Array.prototype.filter.call(nodes, function (el) {
      return el.offsetParent !== null && !el.hidden;
    });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  function scrollLock(on) {
    document.body.classList.toggle('is-scroll-locked', on);
  }
  function addSwipe(el, onNext, onPrev) {
    var x0 = null, y0 = null;
    el.addEventListener('touchstart', function (e) {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      var dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) onNext(); else onPrev();
      }
      x0 = y0 = null;
    }, { passive: true });
  }
  function setupReveal(nodes) {
    var list = Array.prototype.slice.call(nodes || []);
    if (!list.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      list.forEach(function (el) { el.classList.add('reveal', 'is-visible'); });
      return;
    }
    list.forEach(function (el) { el.classList.add('reveal'); });
    var observer = new IntersectionObserver(function (entries) {
      var shown = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Math.min(shown, 5) * 70;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        observer.unobserve(el);
        shown++;
        setTimeout(function () {
          el.style.transitionDelay = '';
          el.style.willChange = 'auto';
        }, delay + 560);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    list.forEach(function (el) { observer.observe(el); });
  }
  function revealPageBlocks() {
    setupReveal(document.querySelectorAll('[data-reveal]'));
  }
  function setupTouchEffects() {
    if (!isTouch) return;
    var SELECTOR = '.origin-card, .trust-card, .review, .car-card, .step, .destination, .stat,' +
      ' .plus, .service, .price-part, .vcard, .ya-card, .legal-block';
    var HOLD = 1600;
    document.addEventListener('touchstart', function (e) {
      var el = e.target.closest ? e.target.closest(SELECTOR) : null;
      if (!el) return;
      el.classList.add('is-touched');
      if (el._touchTimer) clearTimeout(el._touchTimer);
      el._touchTimer = setTimeout(function () {
        el.classList.remove('is-touched');
      }, HOLD);
    }, { passive: true });
  }
  function setupHeroPhoto() {
    if (!HERO_PHOTO || HERO_PHOTO === 'hero.webp') return;
    var bg = document.querySelector('.hero__bg');
    if (!bg) return;
    bg.style.backgroundImage = 'url("' + HERO_PHOTO + '")';
  }
  function setupTimeline() {
    var timeline = document.querySelector('.timeline');
    if (!timeline) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      timeline.classList.add('is-filled');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          timeline.classList.add('is-filled');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(timeline);
  }
  function setupMenu() {
    var burger = document.querySelector('[data-burger]');
    var menu = document.querySelector('[data-menu]');
    if (!burger || !menu) return;
    var items = menu.querySelectorAll('.menu__nav a');
    items.forEach(function (item, i) {
      item.style.transitionDelay = (i * 60) + 'ms';
    });
    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      burger.classList.toggle('is-active', open);
      scrollLock(open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    burger.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });
    menu.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (link) {
        setOpen(false);
        var href = link.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
          e.preventDefault();
          var target = document.querySelector(href);
          if (target) {
            setTimeout(function() {
              target.scrollIntoView({ behavior: 'smooth' });
              if (window.location.protocol !== 'file:') {
                history.pushState(null, null, href);
              }
            }, 150);
          }
        }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false);
    });
    onMediaChange(window.matchMedia('(min-width: 1024px)'), function (e) {
      if (e.matches) setOpen(false);
    });
  }
  function setupCursor() {
    var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!FINE || REDUCED) return;

    var dot = document.getElementById('cur-dot');
    var ring = document.getElementById('cur-ring');
    var label = document.getElementById('cur-label');
    if (!dot) {
      ring = document.createElement('span');
      ring.id = 'cur-ring';
      ring.setAttribute('aria-hidden', 'true');
      label = document.createElement('span');
      label.id = 'cur-label';
      ring.appendChild(label);
      dot = document.createElement('span');
      dot.id = 'cur-dot';
      dot.setAttribute('aria-hidden', 'true');
      document.body.appendChild(ring);
      document.body.appendChild(dot);
    }

    var root = document.documentElement;
    var hide = document.createElement('style');
    hide.textContent =
      'html, html *{cursor:none!important} ' +
      '[data-cursor-off], [data-cursor-off] *, .map-frame, .map-frame *, iframe{cursor:auto!important} ' +
      'html.autoscroll-on #cur-dot, html.autoscroll-on #cur-ring{opacity:0!important;visibility:hidden!important}';
    document.head.appendChild(hide);

    var disc = document.createElement('div');
    disc.className = 'autoscroll-disc';
    disc.setAttribute('aria-hidden', 'true');
    disc.innerHTML =
      '<svg viewBox="0 0 24 24"><path class="autoscroll-disc__up" d="M8 7l4-4 4 4"/><circle class="autoscroll-disc__dot" cx="12" cy="12" r="2.2"/><path class="autoscroll-disc__dn" d="M8 17l4 4 4-4"/></svg>';
    document.body.appendChild(disc);

    var autoScrollActive = false;
    var autoOriginX = 0, autoOriginY = 0, autoCurX = 0, autoCurY = 0, autoDownTime = 0, autoRaf = null;
    var live = false, off = false, blocked = false;
    var m = { x: -100, y: -100 }, d = { x: -100, y: -100 }, r = { x: -100, y: -100 }, raf = null;
    var edgeX = root.clientWidth, edgeY = root.clientHeight;

    function measure() { edgeX = root.clientWidth; edgeY = root.clientHeight; }
    window.addEventListener('resize', measure, { passive: true });

    function show(state) {
      var want = (off || blocked || autoScrollActive) ? false : state;
      if (want === live) return;
      live = want;
      root.classList.toggle('cursor-on', want);
    }

    function inGutter(x, y) {
      return (window.innerWidth > edgeX && x >= edgeX - 3) || (window.innerHeight > edgeY && y >= edgeY - 3);
    }

    function tick() {
      d.x += (m.x - d.x) * 0.85; d.y += (m.y - d.y) * 0.85;
      r.x += (m.x - r.x) * 0.15; r.y += (m.y - r.y) * 0.15;
      dot.style.transform = 'translate(' + d.x.toFixed(2) + 'px,' + d.y.toFixed(2) + 'px) translate(-50%,-50%)';
      ring.style.transform = 'translate(' + r.x.toFixed(2) + 'px,' + r.y.toFixed(2) + 'px) translate(-50%,-50%)';
      var settled = Math.abs(m.x - r.x) < 0.1 && Math.abs(m.y - r.y) < 0.1;
      raf = settled ? null : requestAnimationFrame(tick);
    }

    function stopAutoScroll(e) {
      if (!autoScrollActive) return;
      autoScrollActive = false;
      root.classList.remove('autoscroll-on');
      root.style.scrollBehavior = '';
      disc.classList.remove('is-active', 'is-up', 'is-dn');
      if (autoRaf) { cancelAnimationFrame(autoRaf); autoRaf = null; }
      var fx = (e && typeof e.clientX === 'number') ? e.clientX : autoCurX;
      var fy = (e && typeof e.clientY === 'number') ? e.clientY : autoCurY;
      m.x = d.x = r.x = fx; m.y = d.y = r.y = fy;
      show(true);
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function tickAutoScroll() {
      if (!autoScrollActive) return;
      var dy = autoCurY - autoOriginY;
      var absDy = Math.abs(dy);
      if (absDy > 8) {
        var sign = dy > 0 ? 1 : -1;
        var speed = Math.min(46, Math.pow((absDy - 8) / 8.5, 1.35));
        window.scrollBy({ top: sign * speed, left: 0, behavior: 'instant' });
        disc.classList.toggle('is-dn', sign > 0);
        disc.classList.toggle('is-up', sign < 0);
      } else {
        disc.classList.remove('is-up', 'is-dn');
      }
      autoRaf = requestAnimationFrame(tickAutoScroll);
    }

    window.addEventListener('mousedown', function (e) {
      if (e.button === 1) {
        e.preventDefault();
        if (autoScrollActive) { stopAutoScroll(e); }
        else {
          autoScrollActive = true;
          autoOriginX = autoCurX = m.x = d.x = r.x = e.clientX;
          autoOriginY = autoCurY = m.y = d.y = r.y = e.clientY;
          autoDownTime = performance.now();
          root.classList.add('autoscroll-on');
          root.style.scrollBehavior = 'auto';
          show(false);
          disc.style.transform = 'translate(' + autoCurX.toFixed(1) + 'px,' + autoCurY.toFixed(1) + 'px) translate(-50%,-50%) scale(1)';
          disc.classList.add('is-active');
          if (!autoRaf) autoRaf = requestAnimationFrame(tickAutoScroll);
        }
      } else if (autoScrollActive) {
        e.preventDefault();
        stopAutoScroll(e);
      }
    }, { passive: false });

    window.addEventListener('mouseup', function (e) {
      if (e.button === 1 && autoScrollActive && (performance.now() - autoDownTime) > 240 && Math.hypot(e.clientX - autoOriginX, e.clientY - autoOriginY) > 18) {
        stopAutoScroll(e);
      }
    }, { passive: true });
    window.addEventListener('auxclick', function (e) { if (e.button === 1) e.preventDefault(); }, { passive: false });
    window.addEventListener('wheel', function () { if (autoScrollActive) stopAutoScroll(); }, { passive: true });

    window.addEventListener('mousemove', function (e) {
      if (autoScrollActive) {
        autoCurX = m.x = d.x = r.x = e.clientX;
        autoCurY = m.y = d.y = r.y = e.clientY;
        disc.style.transform = 'translate(' + autoCurX.toFixed(1) + 'px,' + autoCurY.toFixed(1) + 'px) translate(-50%,-50%) scale(1)';
        return;
      }
      if (e.target && e.target.closest && e.target.closest('[data-cursor-off], .map-frame, iframe')) {
        blocked = true; show(false); return;
      }
      blocked = false;
      if (off) return;
      if (inGutter(e.clientX, e.clientY)) { show(false); return; }
      m.x = e.clientX; m.y = e.clientY;
      show(true);
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });

    var CLICKY = 'a, button, [role="option"], [role="button"], .sel__btn, .sel__opt, .select-row, .country-row, .car-card, .filter, .faq__q, [data-cursor]';
    var TEXTY = 'input:not([type="hidden"]):not([type="checkbox"]), textarea';

    function resolveLabel(el) {
      if (!el) return '';
      if (el.hasAttribute('data-cursor')) return el.getAttribute('data-cursor');
      if (el.matches('.modal__close, .lightbox__close')) return 'Close';
      if (el.matches('.modal__nav--prev, .lightbox__nav--prev, .carousel__arrow--prev')) return 'Prev';
      if (el.matches('.modal__nav--next, .lightbox__nav--next, .carousel__arrow--next')) return 'Next';
      if (el.matches('.burger')) return 'Menu';
      if (el.matches('.quiz__opt')) return 'Choose';
      if (el.matches('.quiz__back')) return 'Back';
      if (el.matches('.map-shield')) return 'Map';
      if (el.matches('.sel__btn, .sel__opt, .select-row, .country-row, .phone-code')) return 'Pick';
      if (el.matches('.filter')) return 'Filter';
      if (el.matches('.faq__q')) return 'Read';
      if (el.matches('.car-card')) return 'Spec';
      if (el.matches('a[href^="tel:"]')) return 'Call';
      if (el.matches('a[href^="mailto:"]')) return 'Mail';
      if (el.matches('button[type="submit"]')) return 'Send';
      if (el.matches('.logo')) return 'Home';
      return 'Open';
    }

    function setState(el) {
      var texty = el && el.closest ? el.closest(TEXTY) : null;
      var clicky = !texty && el && el.closest ? el.closest(CLICKY) : null;
      dot.classList.toggle('is-text', !!texty);
      ring.classList.toggle('is-text', !!texty);
      dot.classList.toggle('is-over', !!clicky);
      ring.classList.toggle('is-over', !!clicky);
      ring.classList.toggle('is-active', !!clicky);
      var txt = clicky ? resolveLabel(clicky) : '';
      ring.classList.toggle('has-label', Boolean(txt));
      if (label) label.textContent = txt;
    }

    function resetCursor() { setState(null); show(false); }
    document.addEventListener('pointerleave', resetCursor);

    document.addEventListener('mouseover', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-cursor-off], .map-frame, iframe')) {
        blocked = true; show(false); return;
      }
      blocked = false;
      setState(e.target);
      show(true);
    });
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) resetCursor(); });
    document.addEventListener('mouseleave', resetCursor);
    document.addEventListener('pointerleave', resetCursor);
    window.addEventListener('blur', resetCursor);
    window.addEventListener('touchstart', function () { off = true; show(false); hide.remove(); }, { once: true, passive: true });
  }
  function createLightbox() {
    var box = null, boxImg = null, caption = null, zoomHint = null;
    var items = [], current = 0, lastFocus = null;
    var scale = 1, minScale = 1, maxScale = 4;
    var originX = 0, originY = 0;
    var panX = 0, panY = 0;
    var isPanning = false, panStartX = 0, panStartY = 0;
    var lastTap = 0;
    var pinchStartDist = 0, pinchStartScale = 1;
    function applyTransform() {
      boxImg.style.transform = 'scale(' + scale + ') translate(' + panX / scale + 'px, ' + panY / scale + 'px)';
      boxImg.style.cursor = scale > 1 ? 'grab' : 'zoom-in';
    }
    function resetZoom() {
      scale = 1; panX = 0; panY = 0;
      boxImg.style.transition = 'transform .25s ease';
      applyTransform();
      setTimeout(function () { boxImg.style.transition = ''; }, 260);
    }
    function clampPan() {
      var maxPx = (boxImg.offsetWidth * (scale - 1)) / 2;
      var maxPy = (boxImg.offsetHeight * (scale - 1)) / 2;
      panX = Math.max(-maxPx, Math.min(maxPx, panX));
      panY = Math.max(-maxPy, Math.min(maxPy, panY));
    }
    function build() {
      box = document.createElement('div');
      box.className = 'lightbox';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', 'Photo viewer');
      box.innerHTML = '' +
        '<button class="lightbox__close" type="button" aria-label="Close">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous photo">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>' +
        '</button>' +
        '<figure class="lightbox__figure">' +
        '<img class="lightbox__img" src="" alt="" draggable="false">' +
        '<figcaption class="lightbox__caption"></figcaption>' +
        '</figure>' +
        '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next photo">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>' +
        '</button>' +
        '<span class="lightbox__zoom-hint">Scroll wheel or double-click to zoom</span>';
      document.body.appendChild(box);
      boxImg = box.querySelector('.lightbox__img');
      caption = box.querySelector('.lightbox__caption');
      zoomHint = box.querySelector('.lightbox__zoom-hint');
      box.querySelector('.lightbox__close').addEventListener('click', close);
      box.querySelector('.lightbox__nav--prev').addEventListener('click', function () { if (scale > 1) { resetZoom(); setTimeout(function () { go(-1); }, 260); } else { go(-1); } });
      box.querySelector('.lightbox__nav--next').addEventListener('click', function () { if (scale > 1) { resetZoom(); setTimeout(function () { go(1); }, 260); } else { go(1); } });
      box.addEventListener('click', function (e) {
        if (e.target === box) close();
      });
      box.addEventListener('wheel', function (e) {
        e.preventDefault();
        var delta = e.deltaY < 0 ? 1.15 : 0.88;
        var rect = boxImg.getBoundingClientRect();
        originX = e.clientX - rect.left - rect.width / 2;
        originY = e.clientY - rect.top - rect.height / 2;
        var newScale = Math.max(minScale, Math.min(maxScale, scale * delta));
        if (newScale !== scale) {
          panX += originX * (1 - newScale / scale);
          panY += originY * (1 - newScale / scale);
          scale = newScale;
          if (scale <= 1) { scale = 1; panX = 0; panY = 0; }
          clampPan();
          applyTransform();
        }
      }, { passive: false });
      boxImg.addEventListener('dblclick', function (e) {
        if (scale > 1) {
          resetZoom();
        } else {
          var rect = boxImg.getBoundingClientRect();
          panX = -(e.clientX - rect.left - rect.width / 2);
          panY = -(e.clientY - rect.top - rect.height / 2);
          scale = 2.5;
          clampPan();
          boxImg.style.transition = 'transform .3s ease';
          applyTransform();
          setTimeout(function () { boxImg.style.transition = ''; }, 320);
        }
      });
      boxImg.addEventListener('mousedown', function (e) {
        if (scale <= 1) return;
        e.preventDefault();
        isPanning = true;
        panStartX = e.clientX - panX;
        panStartY = e.clientY - panY;
        boxImg.style.cursor = 'grabbing';
      });
      window.addEventListener('mousemove', function (e) {
        if (!isPanning) return;
        panX = e.clientX - panStartX;
        panY = e.clientY - panStartY;
        clampPan();
        applyTransform();
      });
      window.addEventListener('mouseup', function () {
        if (!isPanning) return;
        isPanning = false;
        boxImg.style.cursor = scale > 1 ? 'grab' : 'zoom-in';
      });
      box.addEventListener('touchstart', function (e) {
        if (e.touches.length === 2) {
          e.preventDefault();
          pinchStartDist = Math.hypot(
            e.touches[1].clientX - e.touches[0].clientX,
            e.touches[1].clientY - e.touches[0].clientY
          );
          pinchStartScale = scale;
        } else if (e.touches.length === 1 && scale <= 1) {
          var now = Date.now();
          if (now - lastTap < 300) {
            e.preventDefault();
            scale = 2.5;
            panX = 0; panY = 0;
            boxImg.style.transition = 'transform .3s ease';
            applyTransform();
            setTimeout(function () { boxImg.style.transition = ''; }, 320);
          }
          lastTap = now;
        } else if (e.touches.length === 1 && scale > 1) {
          isPanning = true;
          panStartX = e.touches[0].clientX - panX;
          panStartY = e.touches[0].clientY - panY;
        }
      }, { passive: false });
      box.addEventListener('touchmove', function (e) {
        if (e.touches.length === 2) {
          e.preventDefault();
          var dist = Math.hypot(
            e.touches[1].clientX - e.touches[0].clientX,
            e.touches[1].clientY - e.touches[0].clientY
          );
          scale = Math.max(minScale, Math.min(maxScale, pinchStartScale * dist / pinchStartDist));
          if (scale <= 1) { scale = 1; panX = 0; panY = 0; }
          clampPan();
          applyTransform();
        } else if (e.touches.length === 1 && isPanning) {
          e.preventDefault();
          panX = e.touches[0].clientX - panStartX;
          panY = e.touches[0].clientY - panStartY;
          clampPan();
          applyTransform();
        }
      }, { passive: false });
      box.addEventListener('touchend', function (e) {
        if (e.touches.length < 2) isPanning = false;
      });
      addSwipe(box, function () { if (scale <= 1) go(1); }, function () { if (scale <= 1) go(-1); });
    }
    function show(i) {
      if (!items.length) return;
      current = (i + items.length) % items.length;
      var item = items[current];
      resetZoom();
      boxImg.src = item.src;
      boxImg.alt = item.alt || '';
      var text = items.length > 1
        ? (item.alt || '') + '  ·  ' + (current + 1) + ' / ' + items.length
        : (item.alt || '');
      caption.textContent = text.trim();
      caption.hidden = !text.trim();
      box.querySelectorAll('.lightbox__nav').forEach(function (b) { b.hidden = items.length < 2; });
    }
    function go(step) { show(current + step); }
    function onKey(e) {
      trapFocus(e, box);
      if (e.key === 'Escape') { if (scale > 1) resetZoom(); else close(); }
      else if (e.key === 'ArrowLeft' && scale <= 1) go(-1);
      else if (e.key === 'ArrowRight' && scale <= 1) go(1);
      else if (e.key === '+' || e.key === '=') {
        scale = Math.min(maxScale, scale * 1.3); clampPan(); applyTransform();
      } else if (e.key === '-') {
        scale = Math.max(minScale, scale / 1.3);
        if (scale <= 1) { scale = 1; panX = 0; panY = 0; }
        clampPan(); applyTransform();
      }
    }
    function open(list, index) {
      if (!list || !list.length) return;
      if (!box) build();
      items = list;
      lastFocus = document.activeElement;
      show(index || 0);
      box.classList.add('is-open');
      scrollLock(true);
      document.addEventListener('keydown', onKey);
      box.querySelector('.lightbox__close').focus();
    }
    function close() {
      if (!box) return;
      resetZoom();
      box.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      if (!document.querySelector('.modal.is-open, .menu.is-open')) scrollLock(false);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    return { open: open, close: close };
  }
  var lightbox = createLightbox();
  function cardSpecs(car) {
    var out = [];
    var m = mileageText(car);
    if (m) out.push(m);
    if (car.engineVolume) out.push(car.engineVolume.toFixed(1) + 'L');
    else if (car.evSpecs) out.push('Electric');
    if (car.transmission) out.push(car.transmission);
    return out;
  }
  function carCardHtml(car, index) {
    var title = esc(carTitle(car));
    var cover = (car.images && car.images[0]) || '';
    var loadAttr = (typeof index === 'number' && index < 4) ? 'fetchpriority="high"' : 'loading="lazy"';
    var media = cover
      ? '<img src="' + esc(cover) + '" alt="' + title + ' ' + esc(car.year) + '" ' + loadAttr + ' decoding="async" width="640" height="400">'
      : '';
    var meta = [car.year, car.location].filter(Boolean).map(esc).join(' · ');
    var specs = cardSpecs(car);
    var specsHtml = specs.length
      ? '<div class="car-card__specs">' + specs.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>'
      : '';
    var price = car.priceIsFrom ? '<small>from </small>' + formatPrice(car) : formatPrice(car);
    return '' +
      '<article class="car-card" data-car-id="' + esc(car.id) + '">' +
      '<div class="car-card__media">' + media +
      (car.status ? '<span class="car-card__status">' + esc(car.status) + '</span>' : '') +
      '</div>' +
      '<div class="car-card__body">' +
      '<h3 class="car-card__title">' + title + '</h3>' +
      (meta ? '<p class="car-card__meta">' + meta + '</p>' : '') +
      specsHtml +
      '<p class="car-card__price">' + price + '</p>' +
      '<button class="btn btn--outline btn--sm" type="button" data-open-car="' + esc(car.id) + '">View Spec</button>' +
      '</div>' +
      '</article>';
  }
  function createCarModal() {
    var modal = null, els = {}, car = null, photoIndex = 0;
    var lastFocus = null;
    function build() {
      modal = document.createElement('div');
      modal.className = 'modal';
      modal.innerHTML = '' +
        '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
        '<button class="modal__close" type="button" aria-label="Close">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<div class="modal__gallery">' +
        '<div class="modal__photos"></div>' +
        '<button class="modal__nav modal__nav--prev" type="button" aria-label="Previous photo">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>' +
        '</button>' +
        '<button class="modal__nav modal__nav--next" type="button" aria-label="Next photo">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>' +
        '</button>' +
        '<span class="modal__counter"></span>' +
        '</div>' +
        '<div class="modal__body">' +
        '<p class="modal__status"></p>' +
        '<h3 class="modal__title" id="modalTitle"></h3>' +
        '<dl class="modal__specs"></dl>' +
        '<div class="modal__features"></div>' +
        '<p class="modal__price"></p>' +
        '<a class="btn btn--gold btn--full modal__cta" href="index.html#request" data-cursor="Inquire">Inquire With Concierge</a>' +
        '<p class="modal__hint">Click any photo to inspect full-screen</p>' +
        '</div>' +
        '</div>';
      document.body.appendChild(modal);
      els.dialog = modal.querySelector('.modal__dialog');
      els.photos = modal.querySelector('.modal__photos');
      els.counter = modal.querySelector('.modal__counter');
      els.status = modal.querySelector('.modal__status');
      els.title = modal.querySelector('.modal__title');
      els.specs = modal.querySelector('.modal__specs');
      els.features = modal.querySelector('.modal__features');
      els.price = modal.querySelector('.modal__price');
      els.cta = modal.querySelector('.modal__cta');
      els.prev = modal.querySelector('.modal__nav--prev');
      els.next = modal.querySelector('.modal__nav--next');
      modal.querySelector('.modal__close').addEventListener('click', close);
      els.cta.addEventListener('click', function (e) {
        var reqSection = document.getElementById('request');
        if (reqSection) {
          e.preventDefault();
          var pickedCar = car;
          close();
          var commentBox = document.getElementById('reqComment');
          if (commentBox && !commentBox.value.trim() && pickedCar) {
            commentBox.value = carTitle(pickedCar) + ' (' + pickedCar.year + ', ' + pickedCar.location + ')';
          }
          reqSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        } else {
          close();
        }
      });
      els.prev.addEventListener('click', function (e) { e.stopPropagation(); setPhoto(photoIndex - 1); });
      els.next.addEventListener('click', function (e) { e.stopPropagation(); setPhoto(photoIndex + 1); });
      els.photos.addEventListener('click', function (e) {
        if (!car || !e.target.classList.contains('modal__img')) return;
        lightbox.open(car.images.map(function (src, idx) {
          return { src: src, alt: carTitle(car) + ' ' + car.year + ' — photo ' + (idx + 1) };
        }), photoIndex);
      });
      modal.addEventListener('click', function (e) {
        if (e.target === modal) close();
      });
      addSwipe(modal.querySelector('.modal__gallery'),
        function () { setPhoto(photoIndex + 1); },
        function () { setPhoto(photoIndex - 1); });
    }
    function setPhoto(i) {
      if (!car || !car.images.length) return;
      var imgs = els.photos.querySelectorAll('.modal__img');
      if (imgs.length) imgs[photoIndex].classList.remove('is-active');
      photoIndex = (i + car.images.length) % car.images.length;
      if (imgs.length) imgs[photoIndex].classList.add('is-active');
      els.counter.textContent = (photoIndex + 1) + ' / ' + car.images.length;
      var many = car.images.length > 1;
      els.prev.hidden = !many;
      els.next.hidden = !many;
      els.counter.hidden = !many;
    }
    function specRow(label, value) {
      if (!value) return '';
      return '<div class="modal__spec"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
    }
    function fill(data) {
      car = data;
      photoIndex = 0;
      els.status.textContent = [car.status, car.location].filter(Boolean).join(' · ');
      els.title.textContent = carTitle(car) + ', ' + car.year;
      var engine = [];
      if (car.evSpecs) {
        engine.push(car.evSpecs);
      } else {
        if (car.engineVolume) engine.push(car.engineVolume.toFixed(1) + 'L');
        if (car.horsePower) engine.push(car.horsePower + ' hp');
      }
      els.specs.innerHTML =
        specRow('Powertrain', engine.join(' · ')) +
        specRow('Transmission', car.transmission) +
        specRow('Drivetrain', car.drivetrain) +
        specRow('Mileage', mileageText(car)) +
        specRow('Model Year', car.year) +
        specRow('Origin Hub', car.location);
      var features = car.features || [];
      els.features.innerHTML = features.length
        ? features.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join('')
        : '';
      els.features.hidden = !features.length;
      els.price.innerHTML = car.priceIsFrom
        ? '<small>from </small>' + formatPrice(car)
        : formatPrice(car);
      els.cta.href = managerLink(car);
      els.photos.innerHTML = car.images.map(function (src, idx) {
        return '<img class="modal__img' + (idx === 0 ? ' is-active' : '') + '" src="' + esc(src) + '" alt="' + esc(carTitle(car) + ' ' + car.year + ' — photo ' + (idx + 1)) + '" draggable="false">';
      }).join('');
      setPhoto(0);
    }
    function onKey(e) {
      trapFocus(e, modal);
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') setPhoto(photoIndex - 1);
      else if (e.key === 'ArrowRight') setPhoto(photoIndex + 1);
    }
    function open(data) {
      if (!modal) build();
      fill(data);
      lastFocus = document.activeElement;
      modal.classList.add('is-open');
      scrollLock(true);
      document.addEventListener('keydown', onKey);
      els.dialog.scrollTop = 0;
      modal.querySelector('.modal__close').focus();
    }
    function close() {
      if (!modal) return;
      modal.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      scrollLock(false);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    return { open: open, close: close };
  }
  var carModal = createCarModal();
  function bindCarCards(root) {
    root.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-car]');
      var card = trigger || e.target.closest('[data-car-id]');
      if (!card) return;
      var id = (trigger || card).getAttribute('data-open-car') || card.getAttribute('data-car-id');
      var car = CARS.find(function (c) { return c.id === id; });
      if (car) carModal.open(car);
    });
  }
  function initHomeCars() {
    var grid = document.getElementById('homeGrid');
    if (!grid) return;
    grid.innerHTML = CARS.slice(0, HOME_LIMIT).map(function(c, i){ return carCardHtml(c, i); }).join('');
    setupReveal(grid.querySelectorAll('.car-card'));
    bindCarCards(grid);
  }
  function initCatalogPage() {
    var grid = document.getElementById('catalogGrid');
    if (!grid) return;
    var filtersBox = document.getElementById('catalogFilters');
    var countBox = document.getElementById('catalogCount');
    var noteCount = document.getElementById('catalogNoteCount');
    var shown = CARS.slice(0, CATALOG_LIMIT);
    var activeCountry = 'all';
    var activeCondition = 'all';
    var activeSearch = '';
    if (noteCount) noteCount.textContent = shown.length;
    function draw() {
      var list = shown.filter(function (car) {
        var c = car.location || 'Other';
        var isNew = (typeof car.mileage === 'number' && car.mileage === 0);
        var s = isNew ? 'new' : 'used';
        var matchCountry = (activeCountry === 'all') || (c === activeCountry);
        var matchCondition = (activeCondition === 'all') || (s === activeCondition);
        var matchSearch = true;
        if (activeSearch) {
          var titleText = carTitle(car).toLowerCase();
          matchSearch = titleText.indexOf(activeSearch) !== -1;
        }
        return matchCountry && matchCondition && matchSearch;
      });
      grid.innerHTML = list.map(function(c, i){ return carCardHtml(c, i); }).join('');
      if (countBox) {
        countBox.textContent = list.length
          ? 'Showing ' + list.length + ' vehicles'
          : 'No vehicles match this filter right now';
      }
      setupReveal(grid.querySelectorAll('.car-card'));
    }
    function buildFilters() {
      if (!filtersBox) return;
      var countries = {};
      shown.forEach(function (car) {
        var c = car.location || 'Other';
        countries[c] = true;
      });
      var countryKeys = Object.keys(countries).sort(function(a, b) {
         if (a === 'Germany (EU)' && b !== 'Germany (EU)') return -1;
         if (b === 'Germany (EU)' && a !== 'Germany (EU)') return 1;
         if (a === 'South Korea' && b !== 'South Korea') return -1;
         if (b === 'South Korea' && a !== 'South Korea') return 1;
         return a.localeCompare(b, 'en');
      });
      var searchHtml = '<div class="filter-search">' +
        '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
        '<input type="text" class="search-input" placeholder="Search make or model...">' +
        '<button type="button" class="search-clear" style="display:none;" aria-label="Clear search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>' +
        '</div>';
      var countryHtml = '<div class="filter-row">' +
        '<button class="filter is-active" type="button" data-filter-type="country" data-filter="all">All Origins</button>' +
        countryKeys.map(function (c) {
          return '<button class="filter" type="button" data-filter-type="country" data-filter="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('') +
        '</div>';
      var conditionHtml = '<div class="filter-row">' +
        '<button class="filter is-active" type="button" data-filter-type="condition" data-filter="all">All Conditions</button>' +
        '<button class="filter" type="button" data-filter-type="condition" data-filter="new">Factory New</button>' +
        '<button class="filter" type="button" data-filter-type="condition" data-filter="used">Pre-Owned</button>' +
        '</div>';
      filtersBox.innerHTML = searchHtml + countryHtml + conditionHtml;
      filtersBox.addEventListener('input', function (e) {
        if (e.target.classList.contains('search-input')) {
          activeSearch = e.target.value.toLowerCase().trim();
          var clearBtn = e.target.parentNode.querySelector('.search-clear');
          if (clearBtn) clearBtn.style.display = e.target.value.length > 0 ? 'flex' : 'none';
          draw();
        }
      });
      filtersBox.addEventListener('click', function (e) {
        var clearBtn = e.target.closest('.search-clear');
        if (clearBtn) {
          var input = clearBtn.parentNode.querySelector('.search-input');
          if (input) {
            input.value = '';
            activeSearch = '';
            clearBtn.style.display = 'none';
            draw();
          }
          return;
        }
        var button = e.target.closest('.filter');
        if (!button) return;
        var type = button.getAttribute('data-filter-type');
        var val = button.getAttribute('data-filter');
        if (type === 'country') activeCountry = val;
        if (type === 'condition') activeCondition = val;
        var row = button.closest('.filter-row');
        row.querySelectorAll('.filter').forEach(function (el) {
          el.classList.toggle('is-active', el === button);
        });
        draw();
      });
    }
    buildFilters();
    draw();
    bindCarCards(grid);
  }
  function sendLead(payload) {
    if (!FORM_ENDPOINT) {
      if (window.console && console.info) {
        console.info('Vanguard Bespoke Motors concierge preview:', payload);
      }
      return Promise.resolve({ demo: true });
    }
    return fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (result) {
      if (!result || result.ok !== true) {
        throw new Error(result && result.error ? result.error : ' ');
      }
      return { demo: false };
    });
  }
  var ICON_ERROR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.3v.2"/></svg>';
  var ICON_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.3 12.2 2.6 2.6 4.8-5.2"/></svg>';
  function toast(message, kind) {
    var box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts';
      box.className = 'toasts';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    var el = document.createElement('div');
    el.className = 'toast toast--' + (kind === 'ok' ? 'ok' : 'error');
    el.innerHTML = '<span class="toast__icon">' + (kind === 'ok' ? ICON_OK : ICON_ERROR) +
      '</span><span class="toast__text">' + esc(message) + '</span>';
    box.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('is-visible'); });
    setTimeout(function () {
      el.classList.remove('is-visible');
      setTimeout(function () { el.remove(); }, 400);
    }, 3500);
  }
  function setupCountryPicker(form) {
    var toggle = form.querySelector('[data-country-toggle]');
    var panel = form.querySelector('[data-country-panel]');
    if (!toggle || !panel) return null;
    var search = panel.querySelector('.country-panel__search input');
    var listBox = panel.querySelector('.country-panel__list');
    var flagBox = toggle.querySelector('.phone-code__flag');
    var dialBox = toggle.querySelector('.phone-code__dial');
    var current = COUNTRIES.filter(function (c) { return c.iso === DEFAULT_COUNTRY; })[0] || COUNTRIES[0];
    function rowHtml(c) {
      return '<button class="country-row" type="button" data-iso="' + c.iso + '">' +
        '<span class="country-row__flag">' + flagHtml(c.iso) + '</span>' +
        '<span class="country-row__name">' + esc(c.name) + '</span>' +
        '<span class="country-row__dial">+' + esc(c.dial) + '</span>' +
        '</button>';
    }
    function render(filter) {
      var q = (filter || '').trim().toLowerCase();
      var list = !q ? COUNTRIES : COUNTRIES.filter(function (c) {
        return c.name.toLowerCase().indexOf(q) === 0 ||
          c.name.toLowerCase().indexOf(' ' + q) > -1 ||
          c.dial.indexOf(q.replace(/^\+/, '')) === 0 ||
          c.iso.toLowerCase() === q;
      });
      listBox.innerHTML = list.length
        ? list.map(rowHtml).join('')
        : '<p class="country-panel__empty">No matches found</p>';
    }
    function paint() {
      flagBox.innerHTML = flagHtml(current.iso);
      dialBox.textContent = '+' + current.dial;
      toggle.setAttribute('aria-label', 'Country code: ' + current.name + ', +' + current.dial);
    }
    function open() {
      render('');
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function () {
        panel.classList.add('is-open');
        if (search && !isTouch) search.focus();
      });
    }
    function close() {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      if (search) search.value = '';
      setTimeout(function () { panel.hidden = true; }, 220);
    }
    function isOpen() { return !panel.hidden; }
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isOpen()) close(); else open();
    });
    listBox.addEventListener('click', function (e) {
      var row = e.target.closest('[data-iso]');
      if (!row) return;
      var iso = row.getAttribute('data-iso');
      var found = COUNTRIES.filter(function (c) { return c.iso === iso; })[0];
      if (found) { current = found; paint(); }
      close();
      var phone = form.elements['phone'];
      if (phone) phone.focus();
    });
    if (search) {
      search.addEventListener('input', function () { render(search.value); });
      search.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { close(); toggle.focus(); }
      });
    }
    document.addEventListener('click', function (e) {
      if (!isOpen()) return;
      if (!panel.contains(e.target) && e.target !== toggle) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { close(); toggle.focus(); }
    });
    paint();
    return {
      dial: function () { return current.dial; },
      name: function () { return current.name; }
    };
  }
  function setupCustomSelect(form) {
    var group = form.querySelector('[data-custom-select]');
    if (!group) return;
    var toggle = group.querySelector('[data-select-toggle]');
    var panel = group.querySelector('[data-select-panel]');
    var valSpan = group.querySelector('[data-select-value]');
    var input = group.querySelector('input[name="kind"]');
    var rows = group.querySelectorAll('.select-row');
    if (!toggle || !panel) return;
    function open() {
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function () {
        panel.classList.add('is-open');
      });
    }
    function close() {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      setTimeout(function () { panel.hidden = true; }, 220);
    }
    function isOpen() { return !panel.hidden; }
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isOpen()) close(); else open();
    });
    panel.addEventListener('click', function (e) {
      var row = e.target.closest('.select-row');
      if (!row) return;
      var val = row.getAttribute('data-value');
      if (input) input.value = val;
      if (valSpan) valSpan.textContent = val;
      rows.forEach(function (r) {
        var isSel = (r === row);
        r.classList.toggle('is-selected', isSel);
        r.setAttribute('aria-selected', isSel ? 'true' : 'false');
      });
      close();
    });
    document.addEventListener('click', function (e) {
      if (!isOpen()) return;
      if (!group.contains(e.target) && e.target !== toggle) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { close(); toggle.focus(); }
    });
    form.addEventListener('reset', function () {
      setTimeout(function () {
        var defaultVal = 'In-Stock Allocation';
        if (input) input.value = defaultVal;
        if (valSpan) valSpan.textContent = defaultVal;
        rows.forEach(function (r) {
          var isSel = r.getAttribute('data-value') === defaultVal;
          r.classList.toggle('is-selected', isSel);
          r.setAttribute('aria-selected', isSel ? 'true' : 'false');
        });
      }, 10);
    });
  }
  function setupRequestForm() {
    var form = document.getElementById('requestForm');
    if (!form) return;
    var picker = setupCountryPicker(form);
    setupCustomSelect(form);
    var submit = form.querySelector('[type="submit"]');
    var submitLabel = submit ? submit.textContent : '';
    var busy = false;
    function digitsOf(value) {
      return String(value || '').replace(/\D/g, '');
    }
    function fail(message, fieldName) {
      toast(message, 'error');
      var field = form.elements[fieldName];
      if (field && field.focus) field.focus();
      return false;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var name = (form.elements['name'].value || '').trim();
      var phone = (form.elements['phone'].value || '').trim();
      var email = (form.elements['email'].value || '').trim();
      var kind = (form.elements['kind'].value || '').trim();
      var comment = (form.elements['comment'].value || '').trim();
      if (!name) return fail('Please enter your name', 'name');
      var dial = picker ? picker.dial() : '';
      var totalDigits = digitsOf(dial) + digitsOf(phone);
      if (!digitsOf(phone)) return fail('Please enter your phone number', 'phone');
      if (totalDigits.length < 10) return fail('Please enter a complete phone number', 'phone');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return fail('Please check your email address', 'email');
      }
      if (!form.elements['consent'].checked) {
        return fail('Please confirm the privacy policy consent', 'consent');
      }
      var payload = {
        name: name,
        phone: '+' + digitsOf(dial) + ' ' + phone,
        country: picker ? picker.name() : '',
        email: email,
        kind: kind,
        comment: comment
      };
      busy = true;
      if (submit) {
        submit.textContent = 'Sending...';
        submit.disabled = true;
      }
      sendLead(payload).then(function () {
        if (submit) submit.textContent = 'Request Received';
        toast('Thank you, ' + name + '. Our Scottsdale concierge will reach out shortly.', 'ok');
        setTimeout(function () {
          form.reset();
          if (submit) {
            submit.textContent = submitLabel;
            submit.disabled = false;
          }
          busy = false;
        }, 4500);
      }).catch(function () {
        busy = false;
        if (submit) {
          submit.textContent = submitLabel;
          submit.disabled = false;
        }
        toast('Could not send online. Please call our Scottsdale desk directly.', 'error');
      });
    });
  }
  function setupCounters() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      nums.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
      return;
    }
    function run(el) {
      var raw = el.getAttribute('data-count');
      var target = parseInt(raw.replace(/\D/g, ''), 10) || 0;
      var prefix = /^\D+/.test(raw) ? raw.match(/^\D+/)[0] : '';
      var suffix = /\D+$/.test(raw) ? raw.match(/\D+$/)[0] : '';
      var start = null;
      var DUR = 1400;
      function tick(now) {
        if (start === null) start = now;
        var p = Math.min((now - start) / DUR, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(target * eased).toLocaleString('en-US') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { observer.observe(el); });
  }
  function setupFaq() {
    var box = document.getElementById('faqList');
    if (!box) return;
    if (!FAQ.length) {
      var section = box.closest('section');
      if (section) section.remove();
      return;
    }
    box.innerHTML = FAQ.map(function (item, i) {
      return '<div class="faq__item">' +
        '<button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a-' + i + '">' +
          '<span>' + esc(item.q) + '</span>' +
          '<svg class="faq__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">' +
          '<path d="M12 5v14M5 12h14"/></svg>' +
        '</button>' +
        '<div class="faq__a" id="faq-a-' + i + '"><p>' + esc(item.a) + '</p></div>' +
      '</div>';
    }).join('');
    setupReveal(box.querySelectorAll('.faq__item'));
    box.addEventListener('click', function (e) {
      var q = e.target.closest('.faq__q');
      if (!q) return;
      var item = q.parentNode;
      var open = item.classList.contains('is-open');
      box.querySelectorAll('.faq__item.is-open').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  }
  function setupDock() {
    var dock = document.querySelector('[data-dock]');
    if (!dock) return;
    var hero = document.querySelector('.hero');
    if (!hero || !('IntersectionObserver' in window)) {
      dock.classList.add('is-on');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        dock.classList.toggle('is-on', !entry.isIntersecting);
      });
    }, { threshold: 0, rootMargin: '-120px 0px 0px 0px' });
    observer.observe(hero);
  }
  var QUIZ_STEPS = [
    { key: 'state',  q: 'Preferred vehicle condition?', opts: ['Factory New', 'Pre-Owned', 'Open to Both'] },
    { key: 'from',   q: 'Preferred sourcing hub?',      opts: ['Germany (EU)', 'Domestic USA', 'United Kingdom', 'Dubai (UAE)', 'Switzerland', 'South Korea', 'No Preference'] },
    { key: 'budget', q: 'Target turnkey budget?',       opts: ['Under $80,000', '$80,000 – $130,000', '$130,000 – $220,000', '$220,000 and Above'] },
    { key: 'body',   q: 'Preferred body style?',        opts: ['Executive Sedan', 'Luxury SUV', 'Performance Coupe', 'Sportback / Touring'] }
  ];
  function setupQuiz() {
    var root = document.getElementById('quiz');
    if (!root) return;
    var stage = root.querySelector('.quiz__stage');
    var bar = root.querySelector('.quiz__bar span');
    var counter = root.querySelector('.quiz__counter');
    var backBtn = root.querySelector('.quiz__back');
    var quizPicker;
    var answers = {};
    var step = 0;
    var TOTAL = QUIZ_STEPS.length + 1; 
    function progress() {
      var pct = Math.round((step / TOTAL) * 100);
      if (bar) bar.style.transform = 'scaleX(' + (pct / 100) + ')';
      if (counter) counter.textContent = 'Step ' + Math.min(step + 1, TOTAL) + ' of ' + TOTAL;
      if (backBtn) backBtn.hidden = step === 0;
    }
    function renderStep() {
      var data = QUIZ_STEPS[step];
      var dense = data.opts.length > 4 ? ' quiz__opts--compact' : '';
      stage.innerHTML =
        '<h3 class="quiz__q">' + esc(data.q) + '</h3>' +
        '<div class="quiz__opts' + dense + '">' +
          data.opts.map(function (o) {
            var active = answers[data.key] === o ? ' is-picked' : '';
            return '<button class="quiz__opt' + active + '" type="button" data-pick="' + esc(o) + '" data-cursor="Choose">' +
              esc(o) + '</button>';
          }).join('') +
        '</div>';
      stage.classList.remove('is-out');
      progress();
    }
    function renderContacts() {
      var picked = QUIZ_STEPS
        .map(function (s) { return answers[s.key]; })
        .filter(Boolean)
        .join(' · ');
      stage.innerHTML =
        '<h3 class="quiz__q">Where should we send your curated spec sheet?</h3>' +
        (picked ? '<p class="quiz__picked">' + esc(picked) + '</p>' : '') +
        '<div class="quiz__fields">' +
          '<div class="field">' +
            '<label class="form-label" for="quizName">Full Name</label>' +
            '<input class="field__input" type="text" id="quizName" placeholder="Your full name">' +
          '</div>' +
          '<div class="field">' +
            '<label class="form-label" for="quizPhone">Phone Number</label>' +
            '<div class="phone-field">' +
              '<button class="phone-code" type="button" data-country-toggle aria-expanded="false" aria-haspopup="listbox">' +
                '<span class="phone-code__flag"></span>' +
                '<span class="phone-code__dial">+1</span>' +
                '<svg class="phone-code__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<input class="field__input" type="tel" id="quizPhone" placeholder="(480) 555-0194">' +
              '<div class="country-panel" data-country-panel hidden>' +
                '<div class="country-panel__search"><input type="text" placeholder="Search country or code" aria-label="Search country"></div>' +
                '<div class="country-panel__list" role="listbox"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="form-label" for="quizEmail">Email <span class="is-muted">— optional</span></label>' +
            '<input class="field__input" type="email" id="quizEmail" placeholder="you@example.com">' +
          '</div>' +
          '<div class="field">' +
            '<label class="form-label" for="quizComment">Spec Notes <span class="is-muted">— optional</span></label>' +
            '<textarea class="field__area" id="quizComment" rows="3" placeholder="Exterior color, trim package, target timeline..."></textarea>' +
          '</div>' +
        '</div>' +
        '<button class="btn btn--gold btn--full" type="button" data-quiz-send>Receive 3–5 Verified Allocations</button>' +
        '<p class="form-note">Delivered to your inbox within 1 business day — zero obligation</p>';
      quizPicker = setupCountryPicker(stage);
      stage.classList.remove('is-out');
      progress();
    }
    function renderDone(name) {
      stage.innerHTML =
        '<div class="quiz__done">' +
          '<span class="quiz__check" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
            '<circle cx="12" cy="12" r="9"/><path d="m8.3 12.2 2.6 2.6 4.8-5.2"/></svg>' +
          '</span>' +
          '<h3 class="quiz__q">Thank you' + (name ? ', ' + esc(name) : '') + '!</h3>' +
          '<p class="quiz__picked">Our Scottsdale sourcing desk is preparing 3–5 turnkey allocations for you.</p>' +
        '</div>';
      if (bar) bar.style.transform = 'scaleX(1)';
      if (counter) counter.textContent = 'Complete';
      if (backBtn) backBtn.hidden = true;
    }
    function go(next) {
      if (reduceMotion) { step = next; draw(); return; }
      stage.classList.add('is-out');
      setTimeout(function () { step = next; draw(); }, 180);
    }
    function draw() {
      if (step < QUIZ_STEPS.length) renderStep();
      else renderContacts();
    }
    stage.addEventListener('click', function (e) {
      var opt = e.target.closest('[data-pick]');
      if (opt) {
        answers[QUIZ_STEPS[step].key] = opt.getAttribute('data-pick');
        go(step + 1);
        return;
      }
      var send = e.target.closest('[data-quiz-send]');
      if (send) {
        var name = (document.getElementById('quizName') || {}).value || '';
        var phone = (document.getElementById('quizPhone') || {}).value || '';
        var email = (document.getElementById('quizEmail') || {}).value || '';
        var comment = (document.getElementById('quizComment') || {}).value || '';
        name = name.trim();
        phone = phone.trim();
        email = email.trim();
        comment = comment.trim();
        if (!name) { toast('Please enter your name', 'error'); return; }
        var dial = quizPicker ? quizPicker.dial() : '';
        var digitsOfPhone = phone.replace(/\D/g, '');
        var totalDigits = String(dial).replace(/\D/g, '') + digitsOfPhone;
        if (!digitsOfPhone) { toast('Please enter your phone number', 'error'); return; }
        if (totalDigits.length < 10) { toast('Please check your phone number', 'error'); return; }
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { toast('Please check your email address', 'error'); return; }
        var payload = {
          name: name, 
          phone: '+' + String(dial).replace(/\D/g, '') + ' ' + phone,
          email: email,
          comment: comment,
          state: answers.state || '', from: answers.from || '',
          budget: answers.budget || '', body: answers.body || ''
        };
        send.disabled = true;
        send.textContent = '…';
        sendLead(payload).then(function () {
          toast('Thank you, ' + name + '. Our Scottsdale concierge will reach out shortly.', 'ok');
          renderDone(name);
        }).catch(function () {
          send.disabled = false;
          send.textContent = 'Receive 3–5 Verified Allocations';
          toast('Could not send online. Please call our Scottsdale desk directly.', 'error');
        });
      }
    });
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        if (step > 0) go(step - 1);
      });
    }
    draw();
  }
  function safe(name, fn) {
    try {
      if (typeof fn === 'function') {
        fn();
      }
    } catch (e) {
      console.error('Module warning [' + name + ']:', e);
    }
  }
  function syncConceptBar() {
    var bar = document.querySelector('.concept-bar');
    if (!bar) return;
    function applyH() {
      document.documentElement.style.setProperty('--concept-h', bar.offsetHeight + 'px');
    }
    applyH();
    window.addEventListener('resize', applyH, { passive: true });
  }
  function init() {
    syncConceptBar();
    safe('module', setupMenu);
    safe('module', setupCursor);
    safe('module', setupLuxurySelects);
    safe('module', setupTouchEffects);
    safe('module', setupHeroPhoto);
    safe('module', setupTimeline);
    safe('module', setupProcessPanel);
    safe('module', setupCounters);
    safe('module', setupQuiz);
    safe('module', setupFaq);
    safe('module', setupMapShield);
    safe('module', setupDock);
    safe('module', setupRequestForm);
    safe('module', initHomeCars);
    safe('module', initCatalogPage);
    safe('module', setupLightbox);
    safe('module', revealPageBlocks);
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  }
  function setupMapShield() {
    var shields = document.querySelectorAll('[data-map-shield]');
    if (!shields.length) return;
    Array.prototype.forEach.call(shields, function (shield) {
      var frame = shield.closest('.map-frame');
      shield.addEventListener('click', function () {
        shield.classList.add('is-off');
        if (frame) frame.classList.add('is-live');
      });
      window.addEventListener('scroll', function () {
        if (!frame || !frame.classList.contains('is-live')) return;
        var r = frame.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) {
          shield.classList.remove('is-off');
          frame.classList.remove('is-live');
        }
      }, { passive: true });
    });
  }
  function setupProcessPanel() {
    var panel = document.getElementById('processPanel');
    var steps = document.querySelectorAll('.step');
    if (!panel || !steps.length || !('IntersectionObserver' in window)) return;
    var inner = panel.querySelector('.panel__inner');
    var numEl = panel.querySelector('.panel__num');
    var iconEl = panel.querySelector('.panel__icon');
    var titleEl = panel.querySelector('.panel__title');
    var descEl = panel.querySelector('.panel__desc');
    var mediaEl = panel.querySelector('.panel__media');
    if (!inner) return;
    var activeIndex = -1;
    var token = 0;
    function fill(i) {
      var step = steps[i];
      if (!step) return;
      var icon = step.querySelector('.step__icon');
      var title = step.querySelector('.step__title');
      var desc = step.querySelector('.step__desc');
      var marker = step.querySelector('.step__marker');
      if (numEl && marker) numEl.textContent = marker.textContent.trim();
      if (iconEl && icon) iconEl.innerHTML = icon.outerHTML;
      if (titleEl && title) titleEl.textContent = title.textContent;
      if (descEl && desc) descEl.textContent = desc.textContent;
      if (mediaEl) {
        var isLast = i === steps.length - 1;
        if (isLast) {
          var styleAttr = PROCESS_LAST_PHOTO.style ? ' style="' + esc(PROCESS_LAST_PHOTO.style) + '"' : '';
          mediaEl.innerHTML = '<img src="' + esc(PROCESS_LAST_PHOTO.src) + '" alt="' +
            esc(PROCESS_LAST_PHOTO.alt) + '" loading="lazy" decoding="async" ' +
            'width="640" height="400" class="panel__photo"' + styleAttr + '>';
          mediaEl.hidden = false;
        } else {
          mediaEl.innerHTML = '';
          mediaEl.hidden = true;
        }
      }
      steps.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
    }
    function setActive(i) {
      if (i === activeIndex) return;
      activeIndex = i;
      if (reduceMotion) { fill(i); return; }
      var mine = ++token;
      inner.classList.add('is-fading');
      setTimeout(function () {
        if (mine !== token) return;
        fill(i);
        inner.classList.remove('is-fading');
      }, 180);
    }
    fill(0);
    steps.forEach(function (s, n) { if (n === 0) s.classList.add('is-active'); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var i = Array.prototype.indexOf.call(steps, entry.target);
        if (i >= 0) setActive(i);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    steps.forEach(function (s) { observer.observe(s); });
  }
  function setupLightbox() {
    var images = Array.prototype.slice.call(
      document.querySelectorAll('.about-grid img, .about__collage img')
    );
    if (!images.length) return;
    var items = images.map(function (img) {
      return { src: img.src, alt: img.alt || '' };
    });
    images.forEach(function (img, i) {
      img.addEventListener('click', function () {
        lightbox.open(items, i);
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  document.addEventListener('click', function (e) {
    var noop = e.target.closest('a[data-demo-noop="true"], a[href="#"]');
    if (noop) e.preventDefault();
  });

  function setupLuxurySelects() {
    var widgets = Array.prototype.slice.call(document.querySelectorAll('[data-select]'));
    if (!widgets.length) return;
    function closeAll(except) {
      widgets.forEach(function (w) {
        if (w === except) return;
        w.dataset.open = 'false';
        var b = w.querySelector('.sel__btn');
        var l = w.querySelector('.sel__list');
        if (b) b.setAttribute('aria-expanded', 'false');
        if (l) l.hidden = true;
      });
    }
    widgets.forEach(function (w) {
      if (w._selBound) return;
      w._selBound = true;
      var btn = w.querySelector('.sel__btn');
      var valEl = w.querySelector('.sel__value');
      var list = w.querySelector('.sel__list');
      var inp = w.querySelector('input[type="hidden"]');
      var opts = Array.prototype.slice.call(w.querySelectorAll('.sel__opt'));
      if (!btn || !list || !opts.length) return;
      function setOpen(state) {
        if (state) closeAll(w);
        w.dataset.open = String(state);
        btn.setAttribute('aria-expanded', String(state));
        list.hidden = !state;
      }
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(w.dataset.open !== 'true');
      });
      opts.forEach(function (opt) {
        opt.addEventListener('click', function (e) {
          e.stopPropagation();
          opts.forEach(function (o) { o.setAttribute('aria-selected', String(o === opt)); });
          if (valEl) valEl.textContent = opt.textContent.trim();
          if (inp) inp.value = opt.getAttribute('data-value') || opt.textContent.trim();
          setOpen(false);
          btn.focus();
        });
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-select]')) closeAll(null);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAll(null);
    });
  }

})();
