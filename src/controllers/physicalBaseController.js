import PhysicalBase from '../models/physicalBase.js';

export const createBase = async (req, res) => {
    try {
        const { name, address } = req.body;
        
        if (!name) {
            return res.status(400).json({ message: 'O nome da base física é obrigatório.' });
        }
        
        const newBase = await PhysicalBase.create({ name, address });
        return res.status(201).json(newBase);

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Base física com este nome já existe.' });
        }
        console.error('Erro ao criar base física:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const listBases = async (req, res) => {
    try {
        const bases = await PhysicalBase.findAll();
        return res.status(200).json(bases);
    } catch (error) {
        console.error('Erro ao listar bases físicas:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const getBaseById = async (req, res) => {
    try {
        const base = await PhysicalBase.findByPk(req.params.id);

        if (!base) {
            return res.status(404).json({ message: 'Base física não encontrada.' });
        }
        return res.status(200).json(base);
    } catch (error) {
        console.error('Erro ao buscar base física:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const updateBase = async (req, res) => {
    try {
        const [updatedRows] = await PhysicalBase.update(req.body, {
            where: { id_base: req.params.id }
        });

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Base física não encontrada ou nenhum dado para atualizar.' });
        }

        const updatedBase = await PhysicalBase.findByPk(req.params.id);
        return res.status(200).json(updatedBase);
        
    } catch (error) {
        console.error('Erro ao atualizar base física:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const deleteBase = async (req, res) => {
    try {
        const deletedRows = await PhysicalBase.destroy({
            where: { id_base: req.params.id }
        });

        if (deletedRows === 0) {
            return res.status(404).json({ message: 'Base física não encontrada.' });
        }

        return res.status(204).send(); 
    } catch (error) {
        console.error('Erro ao deletar base física:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};