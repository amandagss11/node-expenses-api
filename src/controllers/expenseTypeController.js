
import ExpenseType from '../models/expenseType.js';

export const createExpenseType = async (req, res) => {
    try {
        const { description } = req.body;
        
        if (!description) {
            return res.status(400).json({ message: 'A descrição do tipo de despesa é obrigatória.' });
        }
        
        const newType = await ExpenseType.create({ description });
        return res.status(201).json(newType);

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Este tipo de despesa já existe.' });
        }
        console.error('Erro ao criar tipo de despesa:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const listExpenseTypes = async (req, res) => {
    try {
        const types = await ExpenseType.findAll();
        return res.status(200).json(types);
    } catch (error) {
        console.error('Erro ao listar tipos de despesa:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const getExpenseTypeById = async (req, res) => {
    try {
        const type = await ExpenseType.findByPk(req.params.id);

        if (!type) {
            return res.status(404).json({ message: 'Tipo de despesa não encontrado.' });
        }
        return res.status(200).json(type);
    } catch (error) {
        console.error('Erro ao buscar tipo de despesa:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const updateExpenseType = async (req, res) => {
    try {
        const [updatedRows] = await ExpenseType.update(req.body, {
            where: { id_expense_type: req.params.id }
        });

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Tipo de despesa não encontrado ou nenhum dado para atualizar.' });
        }

        const updatedType = await ExpenseType.findByPk(req.params.id);
        return res.status(200).json(updatedType);
        
    } catch (error) {
        console.error('Erro ao atualizar tipo de despesa:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const deleteExpenseType = async (req, res) => {
    try {
        const deletedRows = await ExpenseType.destroy({
            where: { id_expense_type: req.params.id }
        });

        if (deletedRows === 0) {
            return res.status(404).json({ message: 'Tipo de despesa não encontrado.' });
        }

        return res.status(204).send(); 
    } catch (error) {
        console.error('Erro ao deletar tipo de despesa:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};