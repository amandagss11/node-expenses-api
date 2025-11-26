
import { Router } from 'express';
import { 
    createProfile, 
    listProfiles, 
} from '../controllers/profileController.js'; 

const router = Router();

router.route('/profiles')
    .get(listProfiles) 
    .post(createProfile); 



export default router;