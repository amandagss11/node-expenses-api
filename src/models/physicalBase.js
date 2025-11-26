// src/models/PhysicalBase.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const PhysicalBase = sequelize.define('PhysicalBase', {
    id_base: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_base'
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    address: {
        type: DataTypes.STRING(255),
        allowNull: true,
    }
}, {
    tableName: 'physical_bases',
    timestamps: true 
});

export default PhysicalBase;