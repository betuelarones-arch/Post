import User from "../models/User.js";
import Post from "../models/Post.js";
import connectDB from "../db/database.js";

const seedData = async () => {
    try {
        await connectDB();
        
        // Limpiar datos existentes
        await User.deleteMany({});
        await Post.deleteMany({});
        
        // Crear usuarios de prueba
        const users = await User.create([
            {
                name: "Juan",
                lastName: "Pérez",
                email: "juan@example.com",
                age: 25,
                phoneNumber: "1234567890",
                password: "password123"
            },
            {
                name: "María",
                lastName: "García",
                email: "maria@example.com",
                age: 30,
                phoneNumber: "0987654321",
                password: "password123"
            }
        ]);
        
        // Crear posts de prueba
        await Post.create([
            {
                title: "Mi primer post",
                content: "Este es el contenido de mi primer post en la red social",
                hashtags: ["primerpost", "socialmedia", "nodejs"],
                imageUrl: "https://picsum.photos/seed/post1/400/300.jpg",
                user: users[0]._id
            },
            {
                title: "Aprendiendo MongoDB",
                content: "MongoDB es una base de datos NoSQL muy potente y flexible",
                hashtags: ["mongodb", "database", "nosql"],
                imageUrl: "https://picsum.photos/seed/post2/400/300.jpg",
                user: users[1]._id
            },
            {
                title: "Desarrollo web",
                content: "El desarrollo web moderno requiere conocer muchas tecnologías",
                hashtags: ["webdev", "javascript", "frontend"],
                imageUrl: "https://picsum.photos/seed/post3/400/300.jpg",
                user: users[0]._id
            }
        ]);
        
        console.log("Datos de prueba creados exitosamente");
        console.log("Usuarios creados:", users.length);
        console.log("Posts creados: 3");
        
        process.exit(0);
    } catch (error) {
        console.error("Error creando datos de prueba:", error);
        process.exit(1);
    }
};

seedData();
