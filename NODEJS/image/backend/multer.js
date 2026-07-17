import multer from "multer";
import path from "path";
//storage configration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads/')
    },
    filename: (req, file, cb) => {
        // cb(null, file.originalname)  and this provides you original filename
        cb(null, Date.now() + path.extname(file.originalname)) // this provide unique filename
    }
})
//file filter to only accept images
// optional but recommended
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true)
    } else {
        cb(new Error("Only images are allowed"))
    }
}

//Initialize multer instance
const upload = multer({ storage, fileFilter })

export default upload;