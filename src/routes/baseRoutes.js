
import { Router } from 'express';
import { 
    createBase, 
    listBases, 
    getBaseById, 
    updateBase, 
    deleteBase 
} from '../controllers/physicalBaseController.js'; 

const router = Router();


router.route('/bases')
    .get(listBases) 
    .post(createBase); 

router.route('/bases/:id')
    .get(getBaseById) 
    .put(updateBase) 
    .delete(deleteBase); 

export default router;