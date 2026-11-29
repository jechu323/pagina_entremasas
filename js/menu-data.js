/* Carta Entremasas Reñaca — fuente: entremasas2.webnode.es (revisada 29-11-2026)
   Para actualizar precios, edita solo este archivo.
   Estructura: categoría → grupos → items { n: nombre, d: descripción, p: precio (o [normal, XL]) , tag } */

window.MENU = [
  {
    id: "empanadas",
    nombre: "Empanadas",
    icono: "🥟",
    intro: "Nuestra especialidad desde siempre. Masa hecha en casa, horneadas al momento.",
    grupos: [
      { titulo: "Vacuno", items: [
        { n: "Pino", d: "Tradicional relleno chileno de carne molida, cebolla, aceituna y huevo duro.", p: 4100, tag: "Clásica" },
        { n: "Carne, champiñones y queso", d: "Carne jugosa con champiñones salteados y queso fundido.", p: 4400 },
        { n: "Carne, tocino, merkén y queso", d: "Carne con tocino, un toque ahumado de merkén y queso.", p: 4700 },
        { n: "Carne, salsa de cilantro y queso", d: "Carne con salsa fresca de cilantro y queso.", p: 4400 },
        { n: "Mechada queso pebre", d: "Carne mechada con queso fundido y pebre.", p: 4800 },
        { n: "Carne choclo queso", d: "Carne con choclo y queso.", p: 4400 },
        { n: "Pastel de choclo", d: "Pino, aceituna y pastelera de choclo.", p: 4800 },
        { n: "Carne, alcaparra, aceituna negra y queso", d: "", p: 4700 },
        { n: "Carne y queso", d: "", p: 4300 }
      ]},
      { titulo: "Mariscos", items: [
        { n: "Pino de marisco", d: "Tradicional pino preparado con mariscos.", p: 3900 },
        { n: "Ostión, tocino y queso", d: "Ostiones frescos con tocino y queso.", p: 4700 },
        { n: "Camarón, ricota y ciboulette", d: "", p: 4600 },
        { n: "Camarón, champiñón, salsa de cilantro y queso", d: "", p: 4800, tag: "Favorita" },
        { n: "Ostión queso", d: "", p: 4700 },
        { n: "Jaiba crema, cúrcuma, merkén y queso", d: "", p: 4700 },
        { n: "Jaiba y queso", d: "", p: 4700 },
        { n: "Camarón y queso", d: "", p: 4600 },
        { n: "Salmón ahumado, ricota y alcaparra", d: "", p: 4700 },
        { n: "Ostión y camarones tres quesos", d: "Fundo, cabra y azul.", p: 4800 },
        { n: "Locos parmesano", d: "", p: 4800 },
        { n: "Navajuelas, salsa verde y queso", d: "", p: 4500 },
        { n: "Camarón, tocino y queso", d: "", p: 4800 }
      ]},
      { titulo: "Vegetarianas 🌱", items: [
        { n: "Queso de cabra o fundo, tomate y albahaca", d: "", p: 4200 },
        { n: "Queso", d: "La clásica empanada de queso fundido.", p: 3900 },
        { n: "Espinaca, ricota y nueces", d: "", p: 4100 },
        { n: "Queso de cabra, pesto de tomates, albahaca, aceitunas verdes y nueces", d: "", p: 4400 },
        { n: "Champiñón queso", d: "", p: 4100 },
        { n: "Queso aceituna", d: "", p: 4100 },
        { n: "Rúcula, tomate, cebolla, espinaca, aceituna, albahaca y queso", d: "", p: 4400 },
        { n: "Tomate, alcachofa, ricota, pesto de albahaca y queso", d: "", p: 4400 },
        { n: "Cebolla, queso azul y queso de fundo", d: "", p: 4400 }
      ]},
      { titulo: "Pollo", items: [
        { n: "Pollo, jamón y queso", d: "", p: 4200 },
        { n: "Pollo, champiñón y queso", d: "", p: 4100 },
        { n: "Pollo, champiñones, tocino y queso", d: "", p: 4100 },
        { n: "Pollo, tomate, cebolla, pesto de albahaca y queso fundo", d: "", p: 4300 },
        { n: "Pollo, cebolla, aceituna verde y huevo duro", d: "", p: 4300 }
      ]},
      { titulo: "Cerdo", items: [
        { n: "Jamón queso", d: "", p: 4100 },
        { n: "Tocino, cebolla, queso azul y queso fundo", d: "", p: 4200 },
        { n: "Pulled pork, tocino, cebolla y queso", d: "", p: 4200 },
        { n: "Jamón, tomate, orégano y queso", d: "", p: 4300 },
        { n: "Chorizo riojano o tradicional, cebolla y queso", d: "", p: 4200 },
        { n: "Cerdo braseado a la mostaza y miel, cebolla, crema y queso", d: "", p: 4400 }
      ]},
      { titulo: "Cordero", items: [
        { n: "Cordero, cebolla, queso, tocino, champiñón y reducción de vino tinto", d: "", p: 4400 },
        { n: "Cordero, salsa de cilantro, cebolla y queso de cabra", d: "", p: 4400 }
      ]},
      { titulo: "Dulces", items: [
        { n: "Manjar queso", d: "", p: 3900, tag: "Favorita" },
        { n: "Plátano, manjar y crema de avellanas", d: "", p: 4500 }
      ]}
    ]
  },
  {
    id: "compartir",
    nombre: "Para compartir",
    icono: "🍤",
    intro: "Picoteo para la mesa: ideal con un buen sour.",
    grupos: [
      { titulo: "Picoteo", items: [
        { n: "Flor de machas", d: "12 machas a la parmesana.", p: 17400 },
        { n: "Las clásicas empanaditas", d: "Fritas: 2 camarón salsa de cilantro y queso, 2 jaiba queso, 2 pollo champiñón queso.", p: 13200, tag: "Clásico" },
        { n: "Empanaditas al horno", d: "Tres en masa hojaldrada: queso azul, cebolla y tocino; pino de carne; camarón champiñón cilantro queso.", p: 9600 },
        { n: "Marino mixto", d: "Ceviche de salmón, camarones, palta, cebolla morada, pimentón, jengibre y aceite de oliva, con tostadas.", p: 13900 },
        { n: "Tártar de atún", d: "Atún, palta, soya, aceite de sésamo, jengibre, ajo y un toque de wasabi.", p: 12600 },
        { n: "Costillitas de cerdo", d: "Asadas con salsa barbecue, papas fritas y salsa tártara.", p: 15800 },
        { n: "Provoleta", d: "Provolone fundido al horno con pomodoro, orégano y pesto de albahaca, con tostadas.", p: 14500 },
        { n: "Camembert fundido", d: "Con salsa de frutos rojos y un toque de ron, con tostadas.", p: 12600 },
        { n: "Frito mixto", d: "Camarones, calamares y pescado apanados en panko, con salsa tártara y limón.", p: 18900 },
        { n: "Mini sopaipillas con pebre (8)", d: "Hechas en casa.", p: 6000 },
        { n: "Bolitas de prieta (4)", d: "Croquetas de prieta rellenas de queso azul y cebolla, sobre salsa de mostaza.", p: 9900 },
        { n: "Bolitas de mechada (4)", d: "Croquetas de mechada sobre salsa barbecue.", p: 9900 },
        { n: "Mini pichanga", d: "Jamón, queso, aceitunas, pepinillos y encurtidos caseros.", p: 12800 },
        { n: "Camarones al pil pil", d: "Camarones nacionales con ajo laminado y ají cacho de cabra, con tostadas.", p: 10500 },
        { n: "Camarones apanados", d: "En panko, con mayonesa al cilantro.", p: 10500 },
        { n: "Mollejas", d: "Doradas sobre pastelera de choclo y chimichurri al perejil.", p: 15000 },
        { n: "Papas rústicas o clásicas", d: "", p: 6600 },
        { n: "Papas con queso fundo", d: "", p: 7800 }
      ]}
    ]
  },
  {
    id: "tablas",
    nombre: "Tablas",
    icono: "🔥",
    intro: "Para compartir entre amigos. Directo del grill.",
    grupos: [
      { titulo: "Tablas", items: [
        { n: "A La Loma", d: "Lomo de vacuno y plateada de cerdo al grill, papas asadas, cebollín y cherries asados, alcachofas apanadas.", p: 31500 },
        { n: "Entremasas", d: "Lomo de vacuno y pollo al grill, papas a la crema, verduras asadas, tomate, palta y champiñones al ajillo.", p: 32500, tag: "De la casa" },
        { n: "La Entrañable", d: "Entraña de vacuno y plateada de cerdo al grill con chorizo, papas fritas y tomates a la chilena.", p: 33500 },
        { n: "La Variedad", d: "Camarones al pil pil, ostiones y machas a la parmesana, ceviche mixto y surtido de mariscos.", p: 33500 },
        { n: "Pichanga Magallánica", d: "Lomo, papas fritas, chorizo, aceitunas, queso de fundo, huevo duro, tomate, palta y pepinillos.", p: 28000 }
      ]}
    ]
  },
  {
    id: "fondos",
    nombre: "Platos de fondo",
    icono: "🥩",
    intro: "Carnes al horno a carbón, pescados y pastas.",
    grupos: [
      { titulo: "Del grill", items: [
        { n: "Filete encostrado en jamón serrano", d: "Filete al horno a carbón con serrano y tocino crocante, sobre risotto de hongos y queso azul.", p: 18400, tag: "Chef" },
        { n: "Filete al grill y pastelera de choclo", d: "Con reducción de vino tinto carmenere.", p: 18400 },
        { n: "Costillar de cerdo", d: "Baby ribs a las brasas aliñados a la chilena, papas fritas y cebollitas perla acarameladas.", p: 16300 },
        { n: "Cordero braseado en masa filo", d: "Larga cocción con romero, envuelto en masa filo, con papas al tomillo y champiñones.", p: 17300 },
        { n: "Asado de tira con puré de zapallo", d: "Con cebolla caramelizada y reducción de aceto balsámico.", p: 18900 },
        { n: "Corte del día al carbón y ñoquis", d: "Con ñoquis a la crema y queso azul.", p: 17400 },
        { n: "Lomo vetado con papas chauchas", d: "Con salsa de champiñones.", p: 17900 },
        { n: "Lomo vetado o pechuga con polenta", d: "Salsa a las pimientas, polenta grillada y tomates confitados sobre pomodoro.", p: 17900 }
      ]},
      { titulo: "Del mar", items: [
        { n: "Salmón o atún encostrado en sésamo", d: "Con reducción de aceto, mini ensalada verde y cherries.", p: 17200 },
        { n: "Merluza o salmón con salsa de camarones", d: "Mantequilla, salvia, vino blanco y crema, sobre champiñones y vegetales grillados.", p: 17200 },
        { n: "Merluza o salmón beurre blanc", d: "Sobre suave risotto de mote atomatado.", p: 17200 }
      ]},
      { titulo: "Risottos y pastas", items: [
        { n: "Risotto de filete", d: "Portobello, cabernet sauvignon y parmesano.", p: 16100 },
        { n: "Risotto de camarones", d: "Cherries, chardonnay y parmesano.", p: 16100 },
        { n: "Fetuccini o ñoquis con salsa de camarones", d: "Con palta y parmesano.", p: 16100 },
        { n: "Fetuccini o ñoquis al pesto", d: "Pesto de albahaca con nueces y parmesano.", p: 16100 }
      ]},
      { titulo: "Cremas naturales", items: [
        { n: "Crema de zapallo", d: "", p: 6500 },
        { n: "Crema de verduras", d: "", p: 6500 }
      ]}
    ]
  },
  {
    id: "ensaladas-sandwich",
    nombre: "Ensaladas y sándwiches",
    icono: "🥗",
    intro: "Frescas, abundantes y con carácter.",
    grupos: [
      { titulo: "Ensaladas", items: [
        { n: "De ricota y nueces", d: "Lechugas, rúcula, berros, cherries, albahaca y crocante de alcachofa.", p: 12800 },
        { n: "De camarones y alcachofas", d: "Crocante de serrano, rúcula, berros, cilantro y dressing de aceto.", p: 12800 },
        { n: "Asada", d: "Zapallo asado, ricota, nueces, quinoa, cherries asados y dressing de miel y limón.", p: 12800 },
        { n: "De pollo y aceitunas", d: "Champiñones, palta, espinaca, cebollita pluma y dressing de mostaza.", p: 12800 },
        { n: "De camarones", d: "Palmito, palta, aceitunas, cilantro y dressing de mostaza.", p: 12800 },
        { n: "De salmón ahumado", d: "Salmón ahumado caliente, quinoa, palta, alcaparras y sésamo.", p: 12800 },
        { n: "De queso de cabra o chacra", d: "Rúcula, nueces, crocante de tocino y dressing de miel y mostaza.", p: 12800 },
        { n: "De alcachofas y jamón serrano", d: "Espinacas, berros, lonjas de parmesano y vinagreta de alcaparras.", p: 12800 }
      ]},
      { titulo: "Sándwiches", items: [
        { n: "Bocagrande", d: "Hamburguesa de vacuno y cerdo, queso fundo, tocino, portobello, aros de cebolla, palta, lechuga y mayo.", p: 12500, tag: "Top" },
        { n: "Pituquín", d: "Filete sellado, ajo asado, pimiento asado, queso azul y champiñones.", p: 12500 },
        { n: "Gueno", d: "Pollo o lomo, palta, tomate, queso, aceitunas, cebollita y orégano.", p: 12500 },
        { n: "Mechao", d: "Mechada, tomate, puré de palta y mayo al ajo.", p: 12500 },
        { n: "Achanchao", d: "Pulled pork, tocino, queso, cebolla acaramelada, manzana, chucrut y mayo.", p: 12500 },
        { n: "Cabrita Rica", d: "Queso de cabra, pimientos y tomates asados, champiñones, pesto y aceitunas.", p: 12500 }
      ]},
      { titulo: "Menú de niños", items: [
        { n: "Fettuccini Alfredo", d: "", p: 8500 },
        { n: "Pulpito con papas fritas o ensalada", d: "", p: 8500 },
        { n: "Pollo con papas fritas o ensalada", d: "", p: 8500 }
      ]}
    ]
  },
  {
    id: "sour",
    nombre: "Sours y cócteles",
    icono: "🍸",
    intro: "Los sours que nos hicieron famosos. Precios: normal / XL.",
    grupos: [
      { titulo: "Los sour (normal / XL)", items: [
        { n: "Pisco sour tradicional", p: [5900, 7900], tag: "Clásico" },
        { n: "Pisco sour Republicano 40°", p: [7200, 8700] },
        { n: "Pisco sour al limón de Pica", p: [6300, 8100] },
        { n: "Pisco sour miel jengibre", p: [6300, 8200] },
        { n: "Pisco sour Pica menta", p: [6500, 7900] },
        { n: "Sour menta manzana jengibre", p: [6300, 8200] },
        { n: "Sour albahaca", p: [6100, 7900] },
        { n: "Mango o maracuyá sour", p: [6400, 8200], tag: "Favorito" },
        { n: "Frutilla sour", p: [6400, 8200] },
        { n: "Amaretto sour", p: [6100, 8200] },
        { n: "Wine sour", p: [4900, 7700] },
        { n: "Disaronno sour", p: [7500, 8500] },
        { n: "Gin sour", p: [7200, 8300] }
      ]},
      { titulo: "Los de la casa", items: [
        { n: "Raspberries Spritz", d: "Vodka berries, espumante y frutos rojos.", p: 7200 },
        { n: "Pisco Republicano 40° con bebida", d: "", p: 6500 },
        { n: "Disaronno Fizz", d: "Disaronno, limón, tónica y naranja.", p: 7200 },
        { n: "Mojito Ramazzotti", d: "Ramazzotti, menta, limón de Pica.", p: 8900 },
        { n: "Mojigin Hendrick's", d: "", p: 8600, tag: "Favorito" },
        { n: "Mojigin Bulldog", d: "", p: 8900 },
        { n: "Mojigin maracuyá Bombay", d: "", p: 7900 },
        { n: "Espumante frutilla", d: "Espumante, frutillas y menta.", p: 7500 },
        { n: "Caipiriña", d: "", p: 6300 }
      ]},
      { titulo: "Ron", items: [
        { n: "Mojito tradicional", p: 6800 },
        { n: "Mojito Bull", d: "Con Red Bull.", p: 8900 },
        { n: "Mojito albahaca, maracuyá o frutilla", p: 7500 },
        { n: "Piña colada", p: 6800 },
        { n: "Havana Club 7 años cola", p: 6700 }
      ]},
      { titulo: "Gin", items: [
        { n: "Bombay tónica o ginger ale", p: 6900 },
        { n: "Bombay Tom Collins", p: 6900 },
        { n: "Tropical gin Bombay", p: 6500 },
        { n: "Tropical gin maracuyá Bombay", p: 7500 },
        { n: "London Mule Bombay", p: 7900 },
        { n: "Hendrick's tónica o ginger ale", p: 8500 },
        { n: "Hendrick's Tom Collins", p: 8500 },
        { n: "Tropical gin Hendrick's", p: 8000 },
        { n: "Tropical gin maracuyá Hendrick's", p: 8500 },
        { n: "London Mule Hendrick's", p: 8900 },
        { n: "Hendrick's Rosemary", p: 8900 },
        { n: "Sandía Flora Adora Hendrick's", p: 8900 },
        { n: "Basil Smash Hendrick's", p: 8900 },
        { n: "Hendrick's Neptunia", d: "Pomelo, limón y azúcar.", p: 8900 },
        { n: "Bulldog tónica o ginger ale", p: 8600 },
        { n: "Bulldog Tom Collins", p: 8600 },
        { n: "London Mule Bulldog", p: 8800 }
      ]},
      { titulo: "Tequila y Jägermeister", items: [
        { n: "Tequila margarita", p: 6900 },
        { n: "Tequila frutas", p: 7500 },
        { n: "Cervecita", d: "Tequila, naranja, licor de naranja, cerveza y limón.", p: 7200 },
        { n: "Mojito Jägermeister", p: 7900 },
        { n: "Jäger Boom", d: "Con Red Bull.", p: 7500 },
        { n: "Berlin Mule", p: 7900 },
        { n: "Jägermeister Sprite", p: 6900 },
        { n: "Jägermeister bebida", p: 7100 },
        { n: "Shot Jägermeister", p: 4200 }
      ]},
      { titulo: "Vodka y whisky", items: [
        { n: "Stolichnaya ginger ale o naranja", p: 6200 },
        { n: "Red Bull Sunset", d: "Vodka, piña, granadina y Red Bull.", p: 8500 },
        { n: "Absolut ginger o naranja", p: 7500 },
        { n: "Moscow Mule", d: "Vodka, ginger beer, lima y limón.", p: 7800 },
        { n: "Jack Daniel's Old N°7", p: 7700 },
        { n: "Whisky Bull", d: "Con Red Bull.", p: 7500 },
        { n: "Jack Apple Breeze", d: "Jack Apple, limón, tónica y manzana verde.", p: 7800 },
        { n: "Chivas Regal", p: 8500 },
        { n: "Negroni", p: 6900 },
        { n: "Clavo oxidado", p: 7500 },
        { n: "Manhattan", p: 8500 },
        { n: "Whisky Boca", d: "Whisky, limón de Pica, frappé, menta y mango.", p: 7200 }
      ]}
    ]
  },
  {
    id: "bebidas",
    nombre: "Cervezas, vinos y más",
    icono: "🍷",
    intro: "Cervezas, vinos chilenos, mocktails, jugos y café.",
    grupos: [
      { titulo: "Cervezas", items: [
        { n: "Heineken", p: 4400 },
        { n: "Heineken 0°", p: 4400 },
        { n: "Torobayo", p: 4800 },
        { n: "Mestra Ámbar Ale", p: 4400 },
        { n: "Mestra Stout", p: 4400 },
        { n: "Schop Heineken 500 cc", p: 5900 },
        { n: "Schop Austral Calafate 500 cc", p: 6900 }
      ]},
      { titulo: "Vinos", items: [
        { n: "Terrunyo Concha y Toro", d: "Carmenere o Sauvignon Blanc.", p: 35000 },
        { n: "Marqués de Casa Concha", d: "Cabernet Sauvignon o Carmenere.", p: 22000 },
        { n: "Arboleda Errázuriz", d: "Carmenere o Sauvignon Blanc.", p: 19500 },
        { n: "Gran Reserva The Wine Concha y Toro", d: "Cabernet Sauvignon o Carmenere.", p: 17000 },
        { n: "Max Errázuriz", d: "Carmenere.", p: 15500 },
        { n: "Adobe (orgánico)", d: "Cabernet, Carmenere o Sauvignon Blanc.", p: 14500 },
        { n: "Trío Reserva", d: "Cabernet o Chardonnay.", p: 13500 },
        { n: "Casillero del Diablo", d: "Cabernet, Carmenere, Sauvignon Blanc o Chardonnay.", p: 12500 },
        { n: "Copa Casillero del Diablo", d: "", p: 3900 },
        { n: "Copa de sangría", d: "", p: 5900 },
        { n: "Jarra de sangría", d: "", p: 17500 }
      ]},
      { titulo: "Espumantes", items: [
        { n: "Cono Sur Brut 750 cc", p: 14000 },
        { n: "Cono Sur Brut 375 cc", p: 7800 },
        { n: "Undurraga 750 cc", p: 15990 },
        { n: "Undurraga 375 cc", p: 9000 },
        { n: "Viña Mar 750 cc", p: 14000 }
      ]},
      { titulo: "Mocktails (sin alcohol)", items: [
        { n: "Sueño Jamaica", d: "Jamaica con canela, naranja y soda.", p: 3800 },
        { n: "Fresquito", d: "Maracuyá, limón y ginger ale.", p: 3800 },
        { n: "Tropical Gin 0°", p: 5800 },
        { n: "Hibisco Spritz (Ramazzotti 0°)", p: 5800 },
        { n: "Praga Fizz (Tom Collins 0°)", p: 5800 },
        { n: "Zero Tonic (gin tonic 0°)", p: 5800 }
      ]},
      { titulo: "Jugos y bebidas", items: [
        { n: "Limonada tradicional, menta, menta jengibre o frutilla", p: 4100 },
        { n: "Limonada de coco", p: 4500 },
        { n: "Jugos naturales", p: 3900 },
        { n: "Vitamina piña menta jengibre", p: 4300 },
        { n: "Vitamina manzana miel jengibre", p: 4300 },
        { n: "Vitamina de naranja", p: 4100 },
        { n: "Bebida lata", p: 2900 },
        { n: "Agua mineral con o sin gas", p: 2900 }
      ]},
      { titulo: "Café y té", items: [
        { n: "Espresso / lungo / ristretto / americano", p: 2500 },
        { n: "Espresso doble", p: 2900 },
        { n: "Cortado", p: 2800 },
        { n: "Cortado doble", p: 3200 },
        { n: "Capuccino con crema", p: 3800 },
        { n: "Té", p: 2500 },
        { n: "Infusiones", p: 2400 },
        { n: "Té con leche", p: 2800 },
        { n: "Chocolate italiano", p: 3500 }
      ]}
    ]
  },
  {
    id: "postres",
    nombre: "Postres y onces",
    icono: "🍰",
    intro: "El final dulce. Desayunos u onces de 12:00 a 13:00 y de 16:00 a 19:30.",
    grupos: [
      { titulo: "Postres", items: [
        { n: "Brownie", d: "Tibio, con helado a elección.", p: 4200 },
        { n: "Tarta de nuez", d: "Tibia, con helado de vainilla.", p: 4500 },
        { n: "Mousse de avellanas", d: "Base de brownie, mousse de Nutella y crema.", p: 5800 },
        { n: "Cremoso de maracuyá", d: "Base de galletas, crema de maracuyá y merengue.", p: 5800 },
        { n: "Torta Matilda", d: "Bizcocho de chocolate.", p: 4800 },
        { n: "Pirineos", d: "Brownie, manjar, ganache de chocolate y merengue.", p: 5800 },
        { n: "Tiramisú", d: "Galletas, queso crema, café y chocolate.", p: 5800 },
        { n: "Torta Amor", d: "Hojarasca, frambuesa, crema, manjar y mucho amor.", p: 4500 },
        { n: "Copa de helado a elección", d: "", p: 3800 }
      ]},
      { titulo: "Desayunos u onces", items: [
        { n: "Costero", d: "Panini (pollo palta mayo, jamón queso o huevo mayo jamón) con café o té. Agrega jugo de naranja por $1.400.", p: 6800 },
        { n: "Antojo dulce", d: "Café o té con un trozo de torta a elección.", p: 6800 },
        { n: "Tostadas", d: "Con palta o huevo revuelto, más café o té.", p: 6800 }
      ]}
    ]
  }
];
