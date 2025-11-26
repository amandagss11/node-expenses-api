
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ExpenseType = sequelize.define('ExpenseType', {
    id_expense_type: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_expense_type'
    },
    description: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true
    },
    is_active: { 
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    }
}, {
    tableName: 'expense_types',
    timestamps: true 
});

export default ExpenseType;