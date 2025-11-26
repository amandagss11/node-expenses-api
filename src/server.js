// src/server.js

import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/database.js';


import './models/associations.js'; 


import creditorRoutes from './routes/creditorRoutes.js';
import userRoutes from './routes/userRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import authRoutes from './routes/authRoutes.js'; 
import baseRoutes from './routes/baseRoutes.js';
import expenseTypeRoutes from './routes/expenseTypeRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());


app.use('/api', authRoutes);    
app.use('/api', userRoutes);     
app.use('/api', profileRoutes);  
app.use('/api', creditorRoutes); 
app.use('/api', baseRoutes);
app.use('/api', expenseTypeRoutes);
app.use('/api', expenseRoutes);
app.use('/api', reportRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ message: 'API de Gestão de Despesas em funcionamento!' });
});

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log(' Conexão com o banco de dados MySQL estabelecida com sucesso!');

        
        await sequelize.sync(); 
        console.log('Tabelas e Associações sincronizadas.');

        
        app.listen(PORT, () => {
            console.log(` Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error(' Não foi possível conectar ao banco de dados:', error.message);
        
        process.exit(1); 
    }
}

startServer();