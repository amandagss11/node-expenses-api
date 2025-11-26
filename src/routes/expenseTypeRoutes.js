
import { Router } from 'express';
import { 
    createExpenseType, 
    listExpenseTypes, 
    getExpenseTypeById, 
    updateExpenseType, 
    deleteExpenseType 
} from '../controllers/expenseTypeController.js'; 

const router = Router();


router.route('/expense-types')
    .get(listExpenseTypes) 
    .post(createExpenseType); 

router.route('/expense-types/:id')
    .get(getExpenseTypeById) 
    .put(updateExpenseType) 
    .delete(deleteExpenseType); 

export default router;