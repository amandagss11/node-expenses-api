
import Creditor from '../models/Creditor.js';


export const createCreditor = async (req, res) => {
    try {
        const { name, document } = req.body;
        
        
        if (!name || !document) {
            return res.status(400).json({ message: 'Nome e Documento são obrigatórios.' });
        }
        
        const newCreditor = await Creditor.create({ name, document });
        return res.status(201).json(newCreditor);

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Documento já cadastrado.' });
        }
        console.error('Erro ao criar credor:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};


export const listCreditors = async (req, res) => {
    try {
        const creditors = await Creditor.findAll();
        return res.status(200).json(creditors);
    } catch (error) {
        console.error('Erro ao listar credores:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

