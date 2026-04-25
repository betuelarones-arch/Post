
db.users.insertMany([
  {
    name: "Juan",
    lastName: "Pérez",
    email: "juan@example.com",
    age: 25,
    phoneNumber: "1234567890",
    password: "password123",
    createdAt: new Date()
  },
  {
    name: "María",
    lastName: "García",
    email: "maria@example.com",
    age: 30,
    phoneNumber: "0987654321",
    password: "password123",
    createdAt: new Date()
  }
]);

// Obtener los IDs de los usuarios creados
const juanId = db.users.findOne({name: "Juan"})._id;
const mariaId = db.users.findOne({name: "María"})._id;

// Crear posts
db.posts.insertMany([
  {
    title: "Mi primer post",
    content: "Este es el contenido de mi primer post en la red social",
    hashtags: ["primerpost", "socialmedia", "nodejs"],
    imageUrl: "https://picsum.photos/seed/post1/400/300.jpg",
    user: juanId,
    createdAt: new Date()
  },
  {
    title: "Aprendiendo MongoDB",
    content: "MongoDB es una base de datos NoSQL muy potente y flexible",
    hashtags: ["mongodb", "database", "nosql"],
    imageUrl: "https://picsum.photos/seed/post2/400/300.jpg",
    user: mariaId,
    createdAt: new Date()
  },
  {
    title: "Desarrollo web",
    content: "El desarrollo web moderno requiere conocer muchas tecnologías",
    hashtags: ["webdev", "javascript", "frontend"],
    imageUrl: "https://picsum.photos/seed/post3/400/300.jpg",
    user: juanId,
    createdAt: new Date()
  }
]);

console.log("Datos de prueba creados exitosamente");
