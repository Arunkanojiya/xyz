import { Image } from "../model/image.js";

export const imageUpload = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const imageUrl = `http://localhost:4000/uploads/${req.file.filename}`

        const image = new Image({
            image: imageUrl ? imageUrl : 'null'
        })

        await image.save();
        res.status(201).json({ 
            success:true,
            message: "Image uploaded successfully",
            image: image
         });
    } catch (error) {
        res.status(400).json({ message: "Image not uploaded" })
    }
}