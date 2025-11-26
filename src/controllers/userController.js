import User from '../models/User.js';
import Profile from '../models/Profile.js'; 

export const createUser = async (req, res) => {
    try {
        const { name, email, password, profile_id } = req.body;
        
        if (!name || !email || !password || !profile_id) {
            return res.status(400).json({ message: 'Todos os campos (nome, email, senha, profile_id) são obrigatórios.' });
        }
        
        const newUser = await User.create({ name, email, password, profile_id });
        
        const userResponse = newUser.toJSON();
        delete userResponse.password;

        return res.status(201).json(userResponse);

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'E-mail já cadastrado.' });
        }
        console.error('Erro ao criar usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const listUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id_user', 'name', 'email', 'is_active', 'profile_id', 'created_at'], 
            include: [{ 
                model: Profile, 
                as: 'profile',
                attributes: ['name'] 
            }]
        });
        return res.status(200).json(users);
    } catch (error) {
        console.error('Erro ao listar usuários:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }, 
            include: [{ 
                model: Profile,
                as: 'profile',
                attributes: ['name']
            }]
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        return res.status(200).json(user);
    } catch (error) {
        console.error('Erro ao buscar usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { name, email, password, profile_id, is_active } = req.body;
        
        const [updatedRows] = await User.update(
            { name, email, password, profile_id, is_active }, 
            { where: { id_user: req.params.id } }
        );

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado ou nenhum dado para atualizar.' });
        }

        const updatedUser = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
        return res.status(200).json(updatedUser);
        
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const deletedRows = await User.destroy({
            where: { id_user: req.params.id }
        });

        if (deletedRows === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        return res.status(204).send();

    } catch (error) {
        console.error('Erro ao deletar usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};