import { Router } from "express";
import ensureAuthenticated from "../Middleware/Auth.js";


const route = Router();

route.get('/', ensureAuthenticated, (req, res) => {
    res.status(200).json([
        { 
            name: "mobile",
            price: 10000
        },
        {
            name: "tv",
            price: 20000
        },
    ])
}
)


export default route;