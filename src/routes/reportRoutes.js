
import { Router } from 'express';
import { exportExpensesToCSV } from '../controllers/reportController.js'; 

const router = Router();


router.get('/reports/expenses-csv', exportExpensesToCSV); 

export default router;