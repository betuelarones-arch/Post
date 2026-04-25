import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
    async createPost(userId, postData) {
        const user = await userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");

        // Process hashtags - convert comma-separated string to array
        const processedData = { ...postData, user: user._id };
        if (postData.hashtags && typeof postData.hashtags === 'string') {
            processedData.hashtags = postData.hashtags.split(',').map(tag => tag.trim()).filter(tag => tag);
        }

        return await postRepository.create(processedData);
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    async getPostsByUser(userId) {
        return await postRepository.findByUser(userId);
    }

    async updatePost(postId, postData) {
        // Process hashtags - convert comma-separated string to array
        const processedData = { ...postData };
        if (postData.hashtags && typeof postData.hashtags === 'string') {
            processedData.hashtags = postData.hashtags.split(',').map(tag => tag.trim()).filter(tag => tag);
        }

        return await postRepository.update(postId, processedData);
    }

    async deletePost(postId) {
        return await postRepository.delete(postId);
    }

    async getPostById(postId) {
        return await postRepository.findById(postId);
    }
}

export default new PostService();