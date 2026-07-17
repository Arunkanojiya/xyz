import express from "express";
import { handleBookDeleteController, handleBookListController, handleBookSearchController, handleBookStoreController, handleBookUpdateController } from "../controller/book.controller.js";
const router = express.Router()

router.post("/addbook",handleBookStoreController)
router.get("/booklist",handleBookListController)
router.get("/booklist/search",handleBookSearchController)
router.put("/updatebook/:id",handleBookUpdateController)
router.delete("/deletebook/:id",handleBookDeleteController)


export default router;  