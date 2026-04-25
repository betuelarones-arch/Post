# Verificación de Endpoints - CRUD Posts

## Rutas Configuradas (src/routes/post.routes.js)
- GET `/posts` → postController.getAll (Lista de posts)
- GET `/posts/create` → postController.showCreateForm (Formulario crear)
- POST `/posts` → postController.create (Crear post)
- GET `/posts/:id` → postController.getById (Ver post)
- GET `/posts/:id/edit` → postController.showEditForm (Formulario editar)
- PUT `/posts/:id` → postController.update (Actualizar post)
- DELETE `/posts/:id` → postController.delete (Eliminar post)

## Vistas y sus Endpoints

### posts.ejs (Lista de posts)
✅ Navbar: `/posts` (brand logo)
✅ Botón crear: `/posts/create` (btn-floating add)
✅ Editar: `/posts/<%= post._id %>/edit` (cada post)
✅ Eliminar: `deletePost('<%= post._id %>')` → DELETE `/posts/:id` (AJAX)
✅ Crear primer post: `/posts/create` (cuando no hay posts)

### post-create.ejs (Formulario crear)
✅ Navbar: `/posts` (brand logo + back button)
✅ Form action: `/posts` (POST)
✅ Cancelar: `/posts` (link)

### post-edit.ejs (Formulario editar)
✅ Navbar: `/posts` (brand logo + back button)
✅ Form action: `/posts/<%= post._id %>?_method=PUT` (POST con override)
✅ Cancelar: `/posts` (link)

### post-detail.ejs (Detalle post)
✅ Editar: `/posts/<%= post._id %>/edit` (btn)
✅ Eliminar: `deletePost('<%= post._id %>')` → DELETE `/posts/:id` (AJAX)
✅ Volver: `/posts` (btn)

## Controller Methods (src/controllers/postController.js)
✅ getAll() → render("posts", { posts })
✅ showCreateForm() → render("post-create", { users })
✅ create() → redirect("/posts")
✅ getById() → render("post-detail", { post })
✅ showEditForm() → render("post-edit", { post })
✅ update() → redirect(`/posts/${id}`)
✅ delete() → redirect("/posts") o JSON response

## Service Methods (src/services/postService.js)
✅ createPost(userId, postData)
✅ getPosts()
✅ getPostById(postId)
✅ updatePost(postId, postData)
✅ deletePost(postId)

## Repository Methods (src/repositories/postRepository.js)
✅ create(post)
✅ findAll()
✅ findById(id)
✅ update(postId, postData) - con updatedAt automático
✅ delete(postId)

## ✅ VERIFICACIÓN: Todos los endpoints son correctos y consistentes
