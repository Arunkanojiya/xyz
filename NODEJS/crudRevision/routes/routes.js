import { Router } from "express";
import { createUser, deleteUser, getUser, loginUser, updateUser } from "../controller/user.controller.js";
import { Authenticated } from "../middleware/auth.js";

const route = Router();

route.get('/user',Authenticated,getUser)
route.post('/user/login',loginUser)
route.post('/create/user',createUser)
route.delete('/delete/user/:id',deleteUser)
route.put('/update/user/:id',updateUser)



export default route;