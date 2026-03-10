const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USER, 
    process.env.DB_PASS || '', 
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false,
        pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
    }
);

const Question = sequelize.define('Question', {
    question: { type: DataTypes.STRING, allowNull: false },
    option_a: { type: DataTypes.STRING },
    option_b: { type: DataTypes.STRING },
    option_c: { type: DataTypes.STRING },
    option_d: { type: DataTypes.STRING },
    correct: { type: DataTypes.INTEGER }
});

const Room = sequelize.define('Room', {
    roomCode: { type: DataTypes.STRING, unique: true },
    hostId: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING, defaultValue: 'LOBBY' },
    currentIndex: { type: DataTypes.INTEGER, defaultValue: 0 }
});

const Player = sequelize.define('Player', {
    username: { type: DataTypes.STRING },
    socketId: { type: DataTypes.STRING },
    score: { type: DataTypes.INTEGER, defaultValue: 0 },
    roomCode: { type: DataTypes.STRING }
});

sequelize.sync({ alter: true }).then(() => console.log("✅ MySQL Tables Synced"));

module.exports = { sequelize, Question, Room, Player };