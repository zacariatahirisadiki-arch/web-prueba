/* Datos de la tienda. Cambia aquí teléfono, precios o productos. */
(function () {
  window.__BRAND__ = {
    nombre: 'Carnicería Al Baraka',
    whatsapp: '34600000000',
    telefono: '+34600000000',
    // Horario: 0 = domingo … 6 = sábado. Tramos en formato [apertura, cierre] (horas decimales).
    horario: {
      0: [],
      1: [[9, 14], [17, 21]],
      2: [[9, 14], [17, 21]],
      3: [[9, 14], [17, 21]],
      4: [[9, 14], [17, 21]],
      5: [[9, 13], [15.5, 21]],
      6: [[9, 21]]
    },
    productos: [
      { id: 'cordero', nombre: 'Cordero', precio: 14.90 },
      { id: 'ternera', nombre: 'Ternera', precio: 12.50 },
      { id: 'pollo', nombre: 'Pollo', precio: 4.95 },
      { id: 'picada', nombre: 'Carne picada', precio: 9.90 },
      { id: 'merguez', nombre: 'Merguez', precio: 10.50 },
      { id: 'pinchos', nombre: 'Pinchos marinados', precio: 11.90 }
    ]
  };
})();
