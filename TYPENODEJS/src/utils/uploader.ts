import multer from 'multer';
import path from 'path';
import { Request } from 'express';

const storage = multer.diskStorage({
    destination:function (req, file, cb) {
        cb(null,"uploads")
    },
    filename:function (req: Request, file, cb) {
        cb(null,Date.now() + "-" + file.originalname)
    }
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.jpg' || ext === '.jpeg' || ext === '.png' || ext === '.gif') {
        cb(null, true);
    }else{
        cb(new Error('Only images are allowed'));
    }
}

export const upload = multer({ storage: storage, fileFilter: fileFilter });