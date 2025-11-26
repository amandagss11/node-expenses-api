
import Expense from '../models/expense.js';
import Creditor from '../models/Creditor.js';
import ExpenseType from '../models/expenseType.js';
import PhysicalBase from '../models/physicalBase.js';
import User from '../models/User.js';


export const createExpense = async (req, res) => {
    try {
        const requiredFields = ['description', 'unit_value', 'quantity', 'due_date', 'creditor_id', 'expense_type_id', 'physical_base_id', 'user_id'];
        
        for (const field of requiredFields) {
            if (!req.body[field]) {
                return res.status(400).json({ message: `O campo '${field}' é obrigatório.` });
            }
        }

      
        const newExpense = await Expense.create(req.body);

        return res.status(201).json(newExpense);

    } catch (error) {
        console.error('Erro ao criar despesa:', error);
       
        return res.status(500).json({ message: 'Erro interno do servidor. Verifique se todas as chaves estrangeiras (IDs) existem.' });
    }
};


export const listExpenses = async (req, res) => {
    try {
        const expenses = await Expense.findAll({
            
            include: [
                { model: Creditor, as: 'creditor', attributes: ['name', 'document'] },
                { model: ExpenseType, as: 'expenseType', attributes: ['description'] },
                { model: PhysicalBase, as: 'physicalBase', attributes: ['name'] },
                { model: User, as: 'user', attributes: ['name', 'email'] },
            ],
           
            order: [['due_date', 'DESC']]
        });
        return res.status(200).json(expenses);
    } catch (error) {
        console.error('Erro ao listar despesas:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

