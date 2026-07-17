import type { AuthRequest } from "../middleware/auth.ts";
import Blog from "../models/Blog.ts";



export const createBlog = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { title, content } = req.body as { title: string; content: string };
        if (!title || !content) {
            return res.status(400).json({ message: "missing fields" });
        }
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

        const blog = await Blog.create({
            title,
            content,
            imageUrl,
            author: req.userId
        })
        return res.status(201).json({ message: "Blog created successfully", blog });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
}

//list blogs
export const listBlogs = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const blogs = await Blog.find().populate("author", "name email").sort({ createdAt: -1 });
        return res.status(200).json({ blogs });
    } catch (error) {
        return res.status(500).json({ message: "Failed to list blogs", error });
    }
}

//get blog by id
export const getBlogById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const blogId = req.params.id;
        const blog = await Blog.findById(blogId).populate("author", "name email");
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        return res.status(200).json({ blog });
    } catch (error) {
        return res.status(500).json({ message: "Failed to get blog", error });
    }
}

//update blog
export const updateBlog = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params as { id: string };
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        if (blog.author.toString() !== req.userId) {
            return res.status(403).json({ message: "Unauthorized to update this blog" });
        }
        const { title, content } = req.body as { title?: string; content?: string };
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
        if (title) blog.title = title;
        if (content) blog.content = content;
        if (imageUrl) blog.imageUrl = imageUrl;
        await blog.save();
        return res.status(200).json({ message: "Blog updated successfully", blog });
    } catch (error) {
        return res.status(500).json({ message: "Failed to update blog", error });
    }
}    

//delete blog
export const deleteBlog = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params as { id: string };
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        if (blog.author.toString() !== req.userId) {
            return res.status(403).json({ message: "Unauthorized to delete this blog" });
        }
        await blog.remove();
        return res.status(200).json({ message: "Blog deleted successfully" });  
    } catch (error) {
        return res.status(500).json({ message: "Failed to delete blog", error });
    }
}