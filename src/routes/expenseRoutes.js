
import { Router } from 'express';
import { 
    createExpense, 
    listExpenses, 
    
} from '../controllers/expenseController.js'; 

const router = Router();


router.route('/expenses')
    .get(listExpenses) 
    .post(createExpense); 


export default router;