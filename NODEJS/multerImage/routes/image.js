import express,{ Router } from "express";
import { imageUpload } from "../controller/image.js";
import { upload } from "../middleware/multer.js";

const route = Router();
route.post('/image',upload.single('image'),imageUpload)

export default route;