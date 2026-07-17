import { Router } from 'express';
import ensureAuthentication from '../middleware/Auth.js';

const router = Router();

router.route('/').get(ensureAuthentication, (req, res) => { 
    console.log('-----login user detail---', req.user);
    
    res.status(200).json([
        {
            name: "mobile",
            price: 10000
        },
        {
            name: "TV",
            price: 10000
        }
    ]);
});

export default router;
