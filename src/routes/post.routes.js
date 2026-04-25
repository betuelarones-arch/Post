import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// WEB Routes - CRUD completo de Posts
router.get("/", postController.getAll);                    // Lista de posts de todos los usuarios
router.get("/create", postController.showCreateForm);      // Formulario de registro para nuevos Posts
router.post("/", postController.create);                   // Crear nuevo post
router.get("/:id", postController.getById);                // Ver post específico
router.get("/:id/edit", postController.showEditForm);      // Formulario para editar posts
router.put("/:id", postController.update);                 // Actualizar posts
router.delete("/:id", postController.delete);              // Eliminar posts

export default router;
