
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Creditor from './Creditor.js';
import ExpenseType from './expenseType.js';
import PhysicalBase from './physicalBase.js';
import User from './User.js'; 

const Expense = sequelize.define('Expense', {
    id_expense: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_expense'
    },
   
    description: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    unit_value: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    total_value: { 
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    due_date: {
        type: DataTypes.DATEONLY, 
        allowNull: false,
    },
  
    creditor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: Creditor, key: 'id_creditor' }
    },
    expense_type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: ExpenseType, key: 'id_expense_type' }
    },
    physical_base_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: PhysicalBase, key: 'id_base' }
    },
    user_id: { 
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: User, key: 'id_user' }
    }
}, {
    tableName: 'expenses',
    timestamps: true,
   
    hooks: {
        beforeValidate: (expense) => {
            
            expense.total_value = expense.unit_value * expense.quantity;
        }
    }
});

export default Expense;