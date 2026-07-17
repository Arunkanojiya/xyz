import { Image } from "../models/image.js";
import { errorHandler } from "../utils/error.js";

const imageUpload = async (req, res, next) => {
    try {
        if (!req.file) {
            return next(errorHandler(400, "No images have been uploaded"))
        }

         const imageUrl = `http://localhost:4000/uploads/${req.file.filename}`

         const image = new Image({
            image: imageUrl ? imageUrl : null,
         })

        // const image = new Image({
        //     // image: req.file ? req.file.path : null
        //     image: req.file?.path || null

        // })
        // res.status(201).json({image})
        
        await image.save();
        res.status(201).json({image})

    } catch (error) {
        next(error)
    }
}

export default imageUpload;