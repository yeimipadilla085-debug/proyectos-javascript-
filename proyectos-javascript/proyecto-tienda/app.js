const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const productos = [
  { id: 1, nombre: "Mouse", categoria: "Periférico", precio: 50000, stock: 10, ventas: 12 },
  { id: 2, nombre: "Teclado", categoria: "Periférico", precio: 120000, stock: 5, ventas: 7 },
  { id: 3, nombre: "Monitor", categoria: "Pantalla", precio: 800000, stock: 2, ventas: 4 },
  { id: 4, nombre: "USB", categoria: "Accesorio", precio: 30000, stock: 0, ventas: 15 },
  { id: 5, nombre: "Diadema", categoria: "Audio", precio: 90000, stock: 8, ventas: 6 }
];

function preguntar(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

async function mostrarTodos() {
  console.log("\n Todos los productos:");
  productos.forEach(p => console.log(`   ${p.nombre} | $${p.precio} | Stock: ${p.stock} | Ventas: ${p.ventas}`));
}

async function stockBajo() {
  const bajos = productos.filter(p => p.stock < 5);
  console.log("\n Stock bajo (<5):");
  bajos.length ? bajos.forEach(p => console.log(`   ${p.nombre} → ${p.stock}`)) : console.log("   Ninguno");
}

async function agotados() {
  const ag = productos.filter(p => p.stock === 0);
  console.log("\n Agotados:");
  ag.length ? ag.forEach(p => console.log(`   ${p.nombre}`)) : console.log("   Ninguno");
}

async function listaNombrePrecio() {
  const lista = productos.map(p => `${p.nombre} - $${p.precio}`);
  console.log("\n Nombre + precio (map):");
  console.log(lista);
}

async function valorInventario() {
  const total = productos.reduce((acc, p) => acc + p.precio * p.stock, 0);
  console.log(`\n Valor total inventario: $${total}`);
}

async function totalVentasAcumuladas() {
  const total = productos.reduce((acc, p) => acc + p.ventas, 0);
  console.log(`\n Total unidades vendidas: ${total}`);
}

async function ordenarPorPrecio() {
  const ord = [...productos].sort((a, b) => a.precio - b.precio);
  console.log("\n Ordenados por precio:");
  ord.forEach(p => console.log(`   ${p.nombre} → $${p.precio}`));
}

async function ordenarPorVentas() {
  const ord = [...productos].sort((a, b) => b.ventas - a.ventas);
  console.log("\n Ordenados por ventas:");
  ord.forEach(p => console.log(`   ${p.nombre} → ${p.ventas} ventas`));
}

async function disponiblesOrdenados() {
  const disp = productos.filter(p => p.stock > 0).sort((a, b) => a.precio - b.precio);
  console.log("\n Disponibles ordenados por precio (filter+sort):");
  disp.forEach(p => console.log(`   ${p.nombre} - $${p.precio}`));
}

async function mensajesReabastecimiento() {
  const msg = productos.filter(p => p.stock === 0).map(p => `${p.nombre} está agotado → reabastecer`);
  console.log("\n Mensajes reabastecimiento (filter+map):");
  msg.length ? msg.forEach(m => console.log(m)) : console.log("   No hay agotados");
}

async function buscarProducto() {
  const bus = (await preguntar("Nombre o ID del producto: ")).trim();
  const encontrado = productos.find(p => p.id === parseInt(bus) || p.nombre.toLowerCase() === bus.toLowerCase());
  encontrado ? console.log(" Encontrado:", encontrado) : console.log(" No encontrado");
}

async function hayAgotados() {
  console.log(productos.some(p => p.stock === 0) ? " Sí hay agotados" : " No hay agotados");
}

async function todosTienenStock() {
  console.log(productos.every(p => p.stock > 0) ? " Todos tienen stock" : " No todos tienen stock");
}

async function clasificarPrecio() {
  const nom = (await preguntar("Nombre del producto: ")).trim();
  const prod = productos.find(p => p.nombre.toLowerCase() === nom.toLowerCase());
  if (!prod) return console.log(" No encontrado");

  let cat;
  switch (true) {
    case (prod.precio < 50000): cat = "Económico"; break;
    case (prod.precio < 150000): cat = "Estándar"; break;
    case (prod.precio < 500000): cat = "Premium"; break;
    default: cat = "Alta Gama";
  }
  console.log(` ${prod.nombre} → ${cat}`);
}

async function reporteFinal() {
  console.log("\n REPORTE FINAL");
  const masCaro = [...productos].sort((a,b)=>b.precio-a.precio)[0];
  const masBarato = [...productos].sort((a,b)=>a.precio-b.precio)[0];
  const masVendido = [...productos].sort((a,b)=>b.ventas-a.ventas)[0];
  const valorInv = productos.reduce((acc,p)=>acc + p.precio*p.stock, 0);
  const totalV = productos.reduce((acc,p)=>acc + p.ventas, 0);
  const cantAgot = productos.filter(p=>p.stock===0).length;

  console.log(`• Más caro: ${masCaro.nombre} ($${masCaro.precio})`);
  console.log(`• Más barato: ${masBarato.nombre} ($${masBarato.precio})`);
  console.log(`• Más vendido: ${masVendido.nombre} (${masVendido.ventas} ventas)`);
  console.log(`• Valor inventario: $${valorInv}`);
  console.log(`• Total vendidas: ${totalV}`);
  console.log(`• Productos agotados: ${cantAgot}`);
}


async function menu() {
  console.log("\n Proyecto 2 cargado - Nivel intermedio\n");

  while (true) {
    const op = await preguntar(`
 GESTIÓN DE VENTAS - TIENDA
1. Mostrar todos
2. Stock bajo
3. Agotados
4. Nombre + precio (map)
5. Valor inventario (reduce)
6. Total ventas (reduce)
7. Ordenar por precio
8. Ordenar por ventas
9. Disponibles ordenados (filter+sort)
10. Mensajes reabastecimiento (filter+map)
11. Buscar producto (find)
12. ¿Hay agotados? (some)
13. ¿Todos con stock? (every)
14. Clasificar por precio (switch)
15. REPORTE FINAL
0. Salir

Elige: `);

    switch (op.trim()) {
      case "1": await mostrarTodos(); break;
      case "2": await stockBajo(); break;
      case "3": await agotados(); break;
      case "4": await listaNombrePrecio(); break;
      case "5": await valorInventario(); break;
      case "6": await totalVentasAcumuladas(); break;
      case "7": await ordenarPorPrecio(); break;
      case "8": await ordenarPorVentas(); break;
      case "9": await disponiblesOrdenados(); break;
      case "10": await mensajesReabastecimiento(); break;
      case "11": await buscarProducto(); break;
      case "12": await hayAgotados(); break;
      case "13": await todosTienenStock(); break;
      case "14": await clasificarPrecio(); break;
      case "15": await reporteFinal(); break;
      case "0":
        console.log("\n Gracias por usar el sistema");
        rl.close();
        return;
      default:
        console.log(" Opción inválida");
    }
    console.log("─".repeat(70));   
  }
}

menu();