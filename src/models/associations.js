import User from './User.js';
import Profile from './profile.js';
import Creditor from './Creditor.js';
import PhysicalBase from './physicalBase.js';
import ExpenseType from './expenseType.js';
import Expense from './expense.js'; 

Profile.hasMany(User, { foreignKey: 'profile_id', as: 'users' });
User.belongsTo(Profile, { foreignKey: 'profile_id', as: 'profile' });


Creditor.hasMany(Expense, { foreignKey: 'creditor_id', as: 'expenses' });
Expense.belongsTo(Creditor, { foreignKey: 'creditor_id', as: 'creditor' });

ExpenseType.hasMany(Expense, { foreignKey: 'expense_type_id', as: 'expenses' });
Expense.belongsTo(ExpenseType, { foreignKey: 'expense_type_id', as: 'expenseType' });

PhysicalBase.hasMany(Expense, { foreignKey: 'physical_base_id', as: 'expenses' });
Expense.belongsTo(PhysicalBase, { foreignKey: 'physical_base_id', as: 'physicalBase' });

User.hasMany(Expense, { foreignKey: 'user_id', as: 'launchedExpenses' });
Expense.belongsTo(User, { foreignKey: 'user_id', as: 'user' });


export { User, Profile, Creditor, PhysicalBase, ExpenseType, Expense };