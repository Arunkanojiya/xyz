import express from 'express';
import { createUser, getUsers } from '../controller/pagination.js';


const router = express.Router();

router.get('/users',getUsers);
router.post('/create',createUser);

export default router;
