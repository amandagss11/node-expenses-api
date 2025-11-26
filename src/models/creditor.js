// src/models/Creditor.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Creditor = sequelize.define('Creditor', {
    id_creditor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_creditor' // Nome da coluna no banco de dados
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    document: { // CNPJ ou CPF
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    }
    // O Sequelize adiciona automaticamente createdAt e updatedAt
}, {
    tableName: 'creditors', // Nome da tabela no banco de dados
    timestamps: true
});

export default Creditor;