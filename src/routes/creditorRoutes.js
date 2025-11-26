
import { Router } from 'express';
import { createCreditor, listCreditors } from '../controllers/creditorController.js'; 

const router = Router();


router.route('/creditors')
    .get(listCreditors) 
    .post(createCreditor); 

export default router;