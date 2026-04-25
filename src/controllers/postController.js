import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
    // WEB: Mostrar lista de posts de todos los usuarios
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts", { posts });
        } catch (error) {
            res.status(500).render("error", { error: error.message });
        }
    }

    // WEB: Mostrar formulario de creación de posts
    async showCreateForm(req, res) {
        try {
            const users = await userRepository.findAll();
            res.render("post-create", { users });
        } catch (error) {
            res.status(500).render("error", { error: error.message });
        }
    }

    // WEB: Crear nuevo post
    async create(req, res) {
        try {
            const { userId, title, content, hashtags, imageUrl } = req.body;
            await postService.createPost(userId, { title, content, hashtags, imageUrl });
            res.redirect("/posts");
        } catch (error) {
            res.status(400).render("error", { error: error.message });
        }
    }

    // WEB: Mostrar detalle de un post específico
    async getById(req, res) {
        try {
            const { id } = req.params;
            const post = await postService.getPostById(id);
            if (!post) throw new Error("Post no encontrado");
            res.render("post-detail", { post });
        } catch (error) {
            res.status(404).render("error", { error: error.message });
        }
    }

    // WEB: Mostrar formulario de edición de post
    async showEditForm(req, res) {
        try {
            const { id } = req.params;
            const post = await postService.getPostById(id);
            if (!post) throw new Error("Post no encontrado");
            res.render("post-edit", { post });
        } catch (error) {
            res.status(404).render("error", { error: error.message });
        }
    }

    // WEB: Actualizar post existente
    async update(req, res) {
        try {
            const { id } = req.params;
            const { title, content, hashtags, imageUrl } = req.body;
            await postService.updatePost(id, { title, content, hashtags, imageUrl });
            res.redirect(`/posts/${id}`);
        } catch (error) {
            res.status(400).render("error", { error: error.message });
        }
    }

    // WEB: Eliminar post
    async delete(req, res) {
        try {
            const { id } = req.params;
            await postService.deletePost(id);
            // If it's an AJAX request, return JSON, otherwise redirect
            if (req.xhr || req.headers.accept.indexOf('json') > -1) {
                return res.json({ message: "Post eliminado exitosamente" });
            }
            res.redirect("/posts");
        } catch (error) {
            if (req.xhr || req.headers.accept.indexOf('json') > -1) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).render("error", { error: error.message });
        }
    }
}

export default new PostController();
