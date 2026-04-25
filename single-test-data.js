// Ejecutar este comando en MongoDB para crear 1 usuario y 1 post de prueba

// 1. Crear un usuario
db.users.insertOne({
  name: "Juan",
  lastName: "Pérez",
  email: "juan@example.com",
  age: 25,
  phoneNumber: "1234567890",
  password: "password123",
  createdAt: new Date()
});

// 2. Obtener el ID del usuario creado y crear un post
const userId = db.users.findOne({name: "Juan"})._id;

db.posts.insertOne({
  title: "Mi primer post",
  content: "Este es el contenido de mi primer post en la red social",
  hashtags: ["primerpost", "socialmedia", "nodejs"],
  imageUrl: "https://picsum.photos/seed/test/400/300.jpg",
  user: userId,
  createdAt: new Date()
});

console.log("✅ Dato de prueba creado exitosamente");
console.log("Usuario: Juan Pérez");
console.log("Post: Mi primer post");
