//Trabajo Integrador. 
//CONSIGNA 1.A — Estructura de datos
// crear un array de objetos llamado libros, con al menos 10 libros, y cada libro debe tener estas propiedades: id → número
//titulo → string , autor → string, anio → número, genero → string, disponible → boolean

const libros = [
  {
    id: 1,
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    anio: 1967,
    genero: "Novela",
    disponible: true
  },
  {
    id: 2,
    titulo: "1984",
    autor: "George Orwell",
    anio: 1949,
    genero: "Distopía",
    disponible: true
  },
  {
    id: 3,
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    anio: 1943,
    genero: "Ficción",
    disponible: false
  },
  {
    id: 4,
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    anio: 1605,
    genero: "Novela",
    disponible: true
  },
  {
    id: 5,
    titulo: "Harry Potter y la piedra filosofal",
    autor: "J.K. Rowling",
    anio: 1997,
    genero: "Fantasía",
    disponible: true
  },
  {
    id: 6,
    titulo: "El señor de los anillos",
    autor: "J.R.R. Tolkien",
    anio: 1954,
    genero: "Fantasía",
    disponible: false
  },
  {
    id: 7,
    titulo: "Crónica de una muerte anunciada",
    autor: "Gabriel García Márquez",
    anio: 1981,
    genero: "Novela",
    disponible: true
  },
  {
    id: 8,
    titulo: "Fahrenheit 451",
    autor: "Ray Bradbury",
    anio: 1953,
    genero: "Ciencia ficción",
    disponible: true
  },
  {
    id: 9,
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    anio: 1813,
    genero: "Romance",
    disponible: false
  },
  {
    id: 10,
    titulo: "La sombra del viento",
    autor: "Carlos Ruiz Zafón",
    anio: 2001,
    genero: "Misterio",
    disponible: true
  }
];

//CONSIGNA 1.B_ Crear un array de objetos llamado usuarios con al menos 5 usuarios. Cada usuario debe tener: id (número),nombre (string),email (string), librosPrestados (array de ids de libros)

const usuarios = [
  {
    id: 1,
    nombre: "Ana Pérez",
    email: "ana.perez@mail.com",
    librosPrestados: [3, 6]
  },
  {
    id: 2,
    nombre: "Juan Gómez",
    email: "juan.gomez@mail.com",
    librosPrestados: []
  },
  {
    id: 3,
    nombre: "María López",
    email: "maria.lopez@mail.com",
    librosPrestados: [1]
  },
  {
    id: 4,
    nombre: "Carlos Fernández",
    email: "carlos.fernandez@mail.com",
    librosPrestados: [2, 5]
  },
  {
    id: 5,
    nombre: "Lucía Martínez",
    email: "lucia.martinez@mail.com",
    librosPrestados: []
  }
];

// Punto 2: Funciones de gestión de libros
//CONSIGNA A.Implementar una función agregarLibro(id, titulo, autor, anio, genero) que agregue un nuevo libro al array libros.

function agregarLibro(id, titulo, autor, anio, genero) {
  const nuevoLibro = {
    id: id,
    titulo: titulo,
    autor: autor,
    anio: anio,
    genero: genero,
    disponible: true
  };

  libros.push(nuevoLibro);
}

// Llamada a la función (agrega el libro al array)
agregarLibro(11, "Rayuela", "Julio Cortázar", 1963, "Novela");
console.log(libros);

//CONSIGNA B.Crear una función buscarLibro(criterio, valor) que permita buscar libros por título, autor o género utilizando el algoritmo de búsqueda lineal
 
// FUNCIÓN DE BÚSQUEDA LINEAL
function buscarLibro(criterio, valor) {
  const resultados = [];

  for (let i = 0; i < libros.length; i++) {
    if (libros[i][criterio] === valor) {
      resultados.push(libros[i]);
    }
  }

  return resultados;
}

// EJECUCIÓN DE LA FUNCIÓN
const resultadoBusqueda = buscarLibro("titulo", "1984");

// MOSTRAR RESULTADO
console.log("Resultado de la búsqueda:");
console.log(resultadoBusqueda);

//CONSIGNA C.Desarrollar una función ordenarLibros(criterio) que ordene los libros por título o año utilizando el algoritmo de ordenamiento burbuja (bubble sort) y luego muestre los libros ordenados en la consola.

function ordenarLibros(criterio) {
  for (let i = 0; i < libros.length - 1; i++) {
    for (let j = 0; j < libros.length - 1 - i; j++) {

      if (criterio === "titulo") {
        if (libros[j].titulo > libros[j + 1].titulo) {
          let aux = libros[j];
          libros[j] = libros[j + 1];
          libros[j + 1] = aux;
        }
      }

      if (criterio === "anio") {
        if (libros[j].anio > libros[j + 1].anio) {
          let aux = libros[j];
          libros[j] = libros[j + 1];
          libros[j + 1] = aux;
        }
      }

    }
  }

  console.log(`Libros ordenados por ${criterio}:`);
  console.log(libros);
}
ordenarLibros("anio");

//CONSIGNA D.Desarrollar una función borrarLibro(id) que elimine el libro que se le pase por parámetro.

function borrarLibro(id) {
  const indice = libros.findIndex(libro => libro.id === id);

  if (indice !== -1) {
    libros.splice(indice, 1);
    console.log(" Libro eliminado correctamente");
  } else {
    console.log(" Libro no encontrado");
  }
}
console.log(" Libros antes de borrar:");
console.log(libros);

borrarLibro(2); // Borra el libro con id 2 → "1984"

console.log(" Libros después de borrar:");
console.log(libros);

//Punto 3: Gestión de usuarios
//CONSIGNA A.Implementar una función registrarUsuario(nombre, email) que agregue un nuevo usuario al array usuarios.

function registrarUsuario(nombre, email) {
  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre: nombre,
    email: email,
    librosPrestados: []
  };

  usuarios.push(nuevoUsuario);
  console.log("Usuario registrado correctamente:");
  console.log(nuevoUsuario);
}
registrarUsuario("María González", "maria@mail.com");

//CONSIGNA B.Implementar una función mostrarTodosLosUsuarios() que me devuelva el array completo de usuarios

function mostrarTodosLosUsuarios() 
{ console.log(usuarios); return usuarios; }
mostrarTodosLosUsuarios();

//CONSIGNA C.Crear una función buscarUsuario(email) que devuelva la información de un usuario dado su email - Buscar usuario por email

function buscarUsuario(email) {
  const usuarioEncontrado = usuarios.find(
    usuario => usuario.email === email
  );

  return usuarioEncontrado;
}
const resultado = buscarUsuario("maria.lopez@mail.com");

console.log("Usuario encontrado:");
console.log(resultado);

//CONSIGNA D.Implementar una función borrarUsuario(nombre, email) que elimine el usuario seleccionado

function borrarUsuario(nombre, email) {
  const indice = usuarios.findIndex(
    usuario => usuario.nombre === nombre && usuario.email === email
  );

  if (indice !== -1) {
    usuarios.splice(indice, 1);
    console.log("Usuario eliminado correctamente");
  } else {
    console.log("Usuario no encontrado");
  }
}
borrarUsuario("María López", "maria.lopez@mail.com");

console.log("Usuarios luego de borrar:");
console.log(usuarios);

//Punto 4: Sistema de Préstamos
//CONSIGNA A.Desarrollar una función prestarLibro(idLibro, idUsuario) que marque un libro como no disponible y lo agregue a la lista de libros prestados del usuario.

function prestarLibro(idLibro, idUsuario) {
  let libroEncontrado = null;
  let usuarioEncontrado = null;

  // Buscar libro
  for (let i = 0; i < libros.length; i++) {
    if (libros[i].id === idLibro) {
      libroEncontrado = libros[i];
    }
  }

  // Buscar usuario
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === idUsuario) {
      usuarioEncontrado = usuarios[i];
    }
  }

  // Validaciones
  if (libroEncontrado === null || usuarioEncontrado === null) {
    console.log("Libro o usuario no encontrado");
    return;
  }

  if (libroEncontrado.disponible === false) {
    console.log("El libro no está disponible");
    return;
  }

  // Prestar libro
  libroEncontrado.disponible = false;
  usuarioEncontrado.librosPrestados.push(idLibro);


  console.log("Libro prestado correctamente");
}
prestarLibro(1, 2);
console.log(libros);
console.log(usuarios);


//CONSIGNA B.Implementar una función devolverLibro(idLibro, idUsuario) que marque un libro como disponible y lo elimine de la lista de libros prestados del usuario.

function devolverLibro(idLibro, idUsuario) {
  let libroEncontrado = null;
  let usuarioEncontrado = null;

  // Buscar el libro
  for (let i = 0; i < libros.length; i++) {
    if (libros[i].id === idLibro) {
      libroEncontrado = libros[i];
    }
  }

  // Buscar el usuario
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === idUsuario) {
      usuarioEncontrado = usuarios[i];
    }
  }

  // Validar existencia
  if (libroEncontrado === null || usuarioEncontrado === null) {
    console.log("Libro o usuario no encontrado");
    return;
  }

  // Marcar libro como disponible
  libroEncontrado.disponible = true;

  // Eliminar libro del usuario
  const indice = usuarioEncontrado.librosPrestados.indexOf(idLibro);

  if (indice !== -1) {
    usuarioEncontrado.librosPrestados.splice(indice, 1);
    console.log("Libro devuelto correctamente");
  } else {
    console.log("El usuario no tenía este libro prestado");
  }
}
devolverLibro(3, 1);

//Punto 5: Sistema de Préstamos
//CONSIGNA A .Crear una función generarReporteLibros() que utilice métodos avanzados de arrays (.map(), .filter(), .reduce()) para generar un reporte con la siguiente información: Cantidad total de libros,Cantidad de libros prestados, Cantidad de libros por género, Libro más antiguo y más nuevo. 

function generarReporteLibros() {

  // Cantidad total de libros
  const totalLibros = libros.length;

  // Cantidad de libros prestados (disponible === false)
  const librosPrestados = libros.filter(libro => libro.disponible === false).length;

  // Cantidad de libros por género
  const librosPorGenero = libros.reduce((acumulador, libro) => {
    if (acumulador[libro.genero]) {
      acumulador[libro.genero]++;
    } else {
      acumulador[libro.genero] = 1;
    }
    return acumulador;
  }, {});

  // Libro más antiguo
  const libroMasAntiguo = libros.reduce((antiguo, libro) => {
    return libro.anio < antiguo.anio ? libro : antiguo;
  });

  // Libro más nuevo
  const libroMasNuevo = libros.reduce((nuevo, libro) => {
    return libro.anio > nuevo.anio ? libro : nuevo;
  });

  // Reporte
  console.log("📚 REPORTE DE LIBROS");
  console.log("Cantidad total de libros:", totalLibros);
  console.log("Cantidad de libros prestados:", librosPrestados);
  console.log("Cantidad de libros por género:", librosPorGenero);
  console.log("Libro más antiguo:", libroMasAntiguo.titulo, "-", libroMasAntiguo.anio);
  console.log("Libro más nuevo:", libroMasNuevo.titulo, "-", libroMasNuevo.anio);
}
generarReporteLibros();

//Punto 6: Identificación Avanzada de libros
//CONSIGNA A .Implementar una función librosConPalabrasEnTitulo() que identifique y muestre todos los libros cuyo título contiene más de una palabra (no títulos que contengan números ni otros caracteres). La función debe devolver un array con los títulos de esos libros y mostrarlo en la consola

function librosConPalabrasEnTitulo() {

  const titulosValidos = libros
    .map(libro => libro.titulo) // nos quedamos solo con los títulos
    .filter(titulo => {

      // 1️⃣ Verificar que el título tenga solo letras y espacios
      const soloLetras = titulo
        .split("")
        .every(caracter =>
          "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ áéíóúÁÉÍÓÚñÑ".includes(caracter)
        );

      // 2️⃣ Verificar que tenga más de una palabra
      const cantidadPalabras = titulo.trim().split(" ").length;

      return soloLetras && cantidadPalabras > 1;
    });

  console.log(" Libros con títulos de más de una palabra:");
  console.log(titulosValidos);

  return titulosValidos;
}
librosConPalabrasEnTitulo();

//Punto 7: Cálculos Estadísticos
//CONSIGNA A .Desarrollar una función calcularEstadisticas() que utilice el objeto Math para calcular y mostrar:Promedio de años de publicación de los libros, año de publicación más frecuente,diferencia en años entre el libro más antiguo y el más nuevo

function calcularEstadisticas() {

  const anios = libros.map(libro => libro.anio);

  // Promedio
  const promedio = Math.round(
    anios.reduce((suma, anio) => suma + anio, 0) / anios.length
  );

  // Año más frecuente
  const frecuencias = anios.reduce((acc, anio) => {
    acc[anio] = (acc[anio] || 0) + 1;
    return acc;
  }, {});

  let anioMasFrecuente = anios[0];

  for (let anio in frecuencias) {
    if (frecuencias[anio] > frecuencias[anioMasFrecuente]) {
      anioMasFrecuente = anio;
    }
  }

  // Diferencia entre más antiguo y más nuevo
  const diferencia = Math.max(...anios) - Math.min(...anios);

  console.log("ESTADÍSTICAS DE LIBROS");
  console.log("Promedio de años:", promedio);
  console.log("Año más frecuente:", anioMasFrecuente);
  console.log("Diferencia entre más antiguo y más nuevo:", diferencia, "años");
}
calcularEstadisticas();

//Punto 8: Manejo de Cadenas
// CONSSIGNA A .Crear una función normalizarDatos() que utilice métodos de strings para: Convertir todos los títulos a mayúsculas ,eliminar espacios en blanco al inicio y final de los nombres de autores ,formatear los emails de los usuarios a minúsculas
function normalizarDatos() {

  // Convertir títulos a mayúsculas y limpiar autores
  libros.forEach(libro => {
    libro.titulo = libro.titulo.toUpperCase();
    libro.autor = libro.autor.trim();
  });

  // Convertir emails de usuarios a minúsculas
  usuarios.forEach(usuario => {
    usuario.email = usuario.email.toLowerCase();
  });

  console.log("Datos normalizados correctamente");
  console.log("Primer libro:", libros[0]);
  console.log("Primer usuario:", usuarios[0]);
}
normalizarDatos();

//Punto 9: Interfaz de Usuario por Consola
//CONSIGNA A.Implementar una función menuPrincipal() que muestre un menú de opciones al  usuario y permita interactuar con el sistema utilizando prompt(). El menú debe incluir opciones para todas las funcionalidades anteriores y utilizar estructuras de control (if, switch, ciclos) para manejar la lógica. Pueden utilizar la estructura que gusten, sin embargo les recomiendo el uso de switch ya que hace al codigo mas limpio y claro a la hora de escribirlo. 

const prompt = require("prompt-sync")();

function menuPrincipal() {
  let opcion;

  do {
    console.log("MENÚ PRINCIPAL");
    console.log("1. Mostrar todos los libros");
    console.log("2. Buscar libro por título");
    console.log("3. Agregar libro");
    console.log("4. Registrar usuario");
    console.log("5. Prestar libro");
    console.log("6. Devolver libro");
    console.log("7. Generar reporte de libros");
    console.log("8. Normalizar datos");
    console.log("9. Salir");

    opcion = prompt("Elegí una opción: ");

    switch (opcion) {
      case "1":
        console.log(libros);
        break;

      case "2":
        const titulo = prompt("Ingresá el título del libro: ");
        console.log(buscarLibro("titulo", titulo));
        break;

      case "3":
        const id = Number(prompt("ID del libro: "));
        const nuevoTitulo = prompt("Título: ");
        const autor = prompt("Autor: ");
        const anio = Number(prompt("Año: "));
        const genero = prompt("Género: ");
        agregarLibro(id, nuevoTitulo, autor, anio, genero);
        console.log("Libro agregado correctamente");
        break;

      case "4":
        const nombre = prompt("Nombre del usuario: ");
        const email = prompt("Email del usuario: ");
        registrarUsuario(nombre, email);
        console.log("Usuario registrado correctamente");
        break;

      case "5":
        const idLibroPrestamo = Number(prompt("ID del libro: "));
        const idUsuarioPrestamo = Number(prompt("ID del usuario: "));
        console.log(prestarLibro(idLibroPrestamo, idUsuarioPrestamo));
        break;

      case "6":
        const idLibroDevolver = Number(prompt("ID del libro: "));
        const idUsuarioDevolver = Number(prompt("ID del usuario: "));
        console.log(devolverLibro(idLibroDevolver, idUsuarioDevolver));
        break;

      case "7":
        generarReporteLibros();
        break;

      case "8":
        normalizarDatos();
        console.log("Datos normalizados correctamente");
        break;

      case "9":
        console.log("👋 Saliendo del sistema...");
        break;

      default:
        console.log(" Opción inválida. Elegí una opción del 1 al 9.");
    }

  } while (opcion !== "9");
}
menuPrincipal();

