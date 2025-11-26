import { Parser } from 'json2csv';
import Expense from '../models/expense.js';
import Creditor from '../models/Creditor.js';
import ExpenseType from '../models/expenseType.js';
import PhysicalBase from '../models/physicalBase.js';
import { Op } from 'sequelize';  

export const exportExpensesToCSV = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        const whereCondition = {};
        if (startDate && endDate) {
            whereCondition.due_date = {
                [Op.between]: [startDate, endDate]
            };
        }

        const expenses = await Expense.findAll({
            where: whereCondition,
            include: [
                { model: Creditor, as: 'creditor', attributes: ['name'] },
                { model: ExpenseType, as: 'expenseType', attributes: ['description'] },
                { model: PhysicalBase, as: 'physicalBase', attributes: ['name'] },
            ],
            raw: true, 
            nest: true 
        });

       
        const dataToExport = expenses.map(expense => ({
            'ID Despesa': expense.id_expense,
            'Descrição': expense.description,
            'Valor Unitário': expense.unit_value,
            'Quantidade': expense.quantity,
            'Valor Total (R$)': expense.total_value,
            'Vencimento': expense.due_date,
            'Data Lançamento': expense.createdAt,
            'Credor': expense.creditor.name,
            'Tipo Despesa': expense.expenseType.description,
            'Base Física': expense.physicalBase.name,
            
        }));

       
        const fields = Object.keys(dataToExport[0] || {});
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(dataToExport);

        res.header('Content-Type', 'text/csv');
        res.attachment('relatorio_despesas.csv'); 
        return res.send(csv);

    } catch (error) {
        console.error('Erro ao gerar relatório CSV:', error);
        return res.status(500).json({ message: 'Erro ao processar o relatório.' });
    }
};