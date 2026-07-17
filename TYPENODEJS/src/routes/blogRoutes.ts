import { Router } from "express";
import {
  createBlog,
  listBlogs,
  updateBlog,
  getBlogById,
  deleteBlog,
} from "../controllers/blog.controller";
import { requireAuth } from "../middleware/auth";
import { upload } from "../utils/uploader";

const router = Router();

/**
 * @openapi
 * /api/blogs:
 *   get:
 *     summary: List blogs
 *     tags: [Blogs]
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/", listBlogs);

/**
 * @openapi
 * /api/blogs/{id}:
 *   get:
 *     summary: Get a blog by ID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: Not found
 */
router.get("/:id", getBlogById);

/**
 * @openapi
 * /api/blogs/create:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     summary: Create a new blog
 *     tags: [Blogs]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Blog created successfully
 */
router.post("/create", requireAuth, upload.single("imageUrl"), createBlog);

/**
 * @openapi
 * /api/blogs/{id}:
 *   patch:
 *     summary: Update a blog (auth required)
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.patch("/:id", requireAuth, upload.single("image"), updateBlog);

/**
 * @openapi
 * /api/blogs/{id}:
 *   delete:
 *     summary: Delete a blog (auth required)
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.delete("/:id", requireAuth, deleteBlog);

export default router;
