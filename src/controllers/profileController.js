import Profile from '../models/Profile.js';

export const createProfile = async (req, res) => {
    try {
        const { name, permissions } = req.body;
        
        if (!name) {
            return res.status(400).json({ message: 'O nome do perfil é obrigatório.' });
        }
        
        const newProfile = await Profile.create({ name, permissions });
        return res.status(201).json(newProfile);

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Perfil com este nome já existe.' });
        }
        console.error('Erro ao criar perfil:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const listProfiles = async (req, res) => {
    try {
        const profiles = await Profile.findAll();
        return res.status(200).json(profiles);
    } catch (error) {
        console.error('Erro ao listar perfis:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};
