import { Router } from "express";
import upload from "../multer.js";
import imageUpload from "../controller/image.js"

const route = Router();

route.post("/image-upload", upload.single('image'), imageUpload)

export default route;