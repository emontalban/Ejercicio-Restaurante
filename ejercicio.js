 const menu = {
    desayuno: {
        bebidas: [
            { nombre: "Café solo", precio: 1.50 },
            { nombre: "Café con leche", precio: 1.80 },
            { nombre: "Zumo de naranja", precio: 2.50 },
            { nombre: "Té verde", precio: 1.70 }
        ],

        platos: [
            { nombre: "Tostada con aguacate", precio: 5.00 },
            { nombre: "Huevos revueltos", precio: 5.50 },
            { nombre: "Tortitas con sirope", precio: 4.50 },
            { nombre: "Bowl de yogur y fruta", precio: 4.00 }
        ],

        dulces: [
            { nombre: "Croissant", precio: 2.20 },
            { nombre: "Magdalenas", precio: 2.00 },
            { nombre: "Tarta casera", precio: 3.50 },
            { nombre: "Donut", precio: 2.30 }
        ],
        extrasDesayuno: [
            { nombre: "Pan tostado extra", precio: 1.00 },
            { nombre: "Mantequilla adicional", precio: 0.80 },
            { nombre: "Mermelada extra", precio: 0.90 },
            { nombre: "Bacon extra", precio: 2.50 }
        ]
    },
 
  comida: {
    primeros: [
      { nombre: "Ensalada César", precio: 8.00 },
      { nombre: "Crema de calabacín", precio: 7.50 },
      { nombre: "Pasta pesto", precio: 9.00 },
      { nombre: "Gazpacho", precio: 6.50 }
    ],
    segundos: [
      { nombre: "Salmón a la plancha", precio: 14.00 },
      { nombre: "Entrecot de ternera", precio: 18.00 },
      { nombre: "Pollo al curry", precio: 12.50 },
      { nombre: "Lasaña vegetal", precio: 11.00 }
    ],
    postres: [
      { nombre: "Tarta de queso", precio: 5.00 },
      { nombre: "Fruta de temporada", precio: 3.50 },
      { nombre: "Brownie con helado", precio: 5.50 },
      { nombre: "Flan casero", precio: 4.00 }
    ],
    extras: [
        { nombre: "Pan artesano", precio: 1.50 },
        { nombre: "Salsa extra", precio: 0.80 },
        { nombre: "Ración de patatas", precio: 3.50 },
        { nombre: "Huevo frito adicional", precio: 1.20 }
    ]
  }
   
};

const comentarios = {
  bebidas: [
    "Una buena bebida para empezar el día.",
    "Perfecto para acompañar su desayuno.",
    "Elección refrescante y equilibrada."
  ],

  platos: [
    "Un desayuno contundente, muy buena elección.",
    "Perfecto para cargar energías por la mañana.",
    "Uno de nuestros platos más pedidos."
  ],

  dulces: [
    "Un toque dulce siempre viene bien.",
    "Ideal para darse un capricho por la mañana.",
    "Perfecto para los más golosos."
  ],

  extrasDesayuno: [
    "Buen añadido, completa perfectamente el desayuno.",
    "Un extra nunca viene mal.",
    "Perfecto para mejorar su desayuno."
  ],
   "primeros": [
    "Muy buena elección para empezar, ¡le va a encantar!",
    "Un plato riquísimo, sale mucho en cocina.",
    "Perfecto, una opción muy equilibrada."
  ],
  "segundos": [
    "¡Plato estrella! Ha elegido usted muy bien.",
    "Excelente elección, nuestro chef le tiene cogido el punto perfecto.",
    "Anotado. Es un plato contundente y con mucho sabor."
  ],
  "postres": [
    "¡El broche de oro! No se puede ir sin probar nuestro dulce.",
    "Buena elección, es el favorito de los más golosos.",
    "Un final perfecto para su comida, ¡disfrútelo!"
  ],
  "extras": [
    "¡Claro que sí! Un extra siempre alegra el plato.",
    "Anotado, un pequeño capricho nunca viene mal.",
    "Buena idea, eso completa perfectamente su pedido."
  ]
  
  
};

function pedirHora(){
    let horaEntrada;
    let esValida = false;
    const regexHora = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    while(!esValida){
        horaEntrada = prompt("¿Qué hora es? Introduce la hora (HH:MM) 24H");
        if (horaEntrada === null) {
            alert("Hasta pronto!");
            return null;
        }
        if(regexHora.test(horaEntrada)){
            esValida = true;
        }
        else{
            alert("Error: Hora incorrecta. Vuelve a intentarlo");
        }  
    }

    let hora = parseInt(horaEntrada.split(":")[0]);
   
    console.log(typeof(hora));
    console.log(hora)
    return hora   
}

function seleccionarMenu(hora){
    let seleccion;

    if(hora >= 7 && hora < 11){
        seleccion = "desayuno";
    }
    else if(hora >= 13 && hora < 16){
        seleccion = "comida"
    }
    else if(hora >= 20 && hora < 23){
        seleccion = "cena"
    }
    else{
        alert(" ¡Lo siento! La cocina esta cerrada ")
    };

    console.log(seleccion)
    alert("¡Bienvenido! - Es hora de la " + seleccion);
    return seleccion
    

}

let pedidoFinal = [];


function elegirPlato(opciones, categoria, hayIncremento = false){

    // elimina acentos, espacios y convierte en minuscula
    const normalizar = (texto) =>
        texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); 
    let comanda = `Elija un ${categoria}: \n`;
    opciones.forEach((elemento) => {
        let precioFinal = hayIncremento ? elemento.precio + 1.75 : elemento.precio;
        comanda += `${elemento.nombre} - ${precioFinal.toFixed(2)}€\n`
    
    }); 
    let eleccion = prompt(comanda);
    let platoElegido = opciones.find((elemento) => normalizar(elemento.nombre) === normalizar(eleccion));

    
    if(platoElegido){

        let precioFinal = hayIncremento ? platoElegido.precio + 1.75 : platoElegido.precio;


        pedidoFinal.push({
        nombre: platoElegido.nombre,
        precio: precioFinal,
        });

    const frase = comentarios[categoria];
    console.log(frase);
    const comentario = frase[Math.floor(Math.random() * frase.length)];
    console.log(comentario);
    alert(`${comentario}`);

    } else {
        alert("Lo siento, ese plato no está en el menú. Por favor, escríbalo de nuevo.");
        return elegirPlato(opciones, categoria,hayIncremento);
    }
console.log(pedidoFinal);
return pedidoFinal;

}

function elegirMenuCompleto(bloqueMenu, hayIncremento) {
     elegirPlato(bloqueMenu.primeros, "primeros", hayIncremento);
     elegirPlato(bloqueMenu.segundos, "segundos", hayIncremento);
     elegirPlato(bloqueMenu.postres, "postres",hayIncremento);
     const quiereExtras = confirm("¿Quieres añadir algun extra?");

     if (quiereExtras) {
         elegirPlato(bloqueMenu.extras, "extras", hayIncremento);
     }

 }
function elegirMenuDesayuno(pedidoDesayuno) {
     elegirPlato(pedidoDesayuno.platos, "platos");
     elegirPlato(pedidoDesayuno.bebidas, "bebidas");
     elegirPlato(pedidoDesayuno.dulces, "dulces");
     const quiereExtras = confirm("¿Quieres añadir algun extra?");

     if (quiereExtras) {
         elegirPlato(pedidoDesayuno.extrasDesayuno, "extrasDesayuno");
     }

}


function mostrarCuenta(){
    let total = 0;
    let resumen = "SU PEDIDO:\n";
    pedidoFinal.forEach(item=>{
    resumen += `- ${item.nombre} -> ${item.precio.toFixed(2)} €\n`;
    total  += item.precio; 
    });
    resumen += `Total a pagar ${total.toFixed(2)}€`
    alert (resumen);  
}

function hacerPedido(){
    const hora = pedirHora();

    if (hora === null){
        return;
    } 
   
    const seleccion= seleccionarMenu(hora);
    if (!seleccion) {
        return
    };

    if (seleccion === "desayuno") {
        elegirMenuDesayuno(menu.desayuno);
    } 
    else if (seleccion === "comida" ){
        elegirMenuCompleto(menu.comida, false);
    }
    else if (seleccion === "cena") {
        elegirMenuCompleto(menu.comida, true);
    }
    mostrarCuenta();
}

hacerPedido();

