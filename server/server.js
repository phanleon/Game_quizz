const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { Room, Player, Question } = require('./models');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on('connection', (socket) => {
    // 1. Tạo phòng
    socket.on('createRoom', async (username) => {
        const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        await Room.create({ roomCode, hostId: socket.id });
        await Player.create({ username, socketId: socket.id, roomCode });
        
        socket.join(roomCode);
        socket.emit('roomCreated', { roomCode, hostId: socket.id });
    });

    // 2. Tham gia phòng
    socket.on('joinRoom', async ({ roomCode, username }) => {
        const room = await Room.findOne({ where: { roomCode, status: 'LOBBY' } });
        if (room) {
            await Player.create({ username, socketId: socket.id, roomCode });
            socket.join(roomCode);
            const players = await Player.findAll({ where: { roomCode } });
            io.to(roomCode).emit('updatePlayers', players);
        } else {
            socket.emit('error', 'Phòng không tồn tại hoặc đã bắt đầu!');
        }
    });

    // 3. Bắt đầu game
    socket.on('startGame', async (roomCode) => {
        const questions = await Question.findAll();
        if (questions.length === 0) return socket.emit('error', 'Chưa có câu hỏi trong DB!');
        
        await Room.update({ status: 'PLAYING', currentIndex: 0 }, { where: { roomCode } });
        const firstQ = questions[0];
        io.to(roomCode).emit('gameStarted', {
            question: firstQ.question,
            answers: [firstQ.option_a, firstQ.option_b, firstQ.option_c, firstQ.option_d],
            index: 0
        });
    });

    // 4. Trả lời
    socket.on('submitAnswer', async ({ roomCode, answerIndex, timeLeft }) => {
        const room = await Room.findOne({ where: { roomCode } });
        const questions = await Question.findAll();
        const currentQ = questions[room.currentIndex];

        if (answerIndex === currentQ.correct) {
            const points = 100 + (timeLeft * 10);
            await Player.increment({ score: points }, { where: { socketId: socket.id } });
        }
    });

    // 5. Câu hỏi tiếp theo
    socket.on('nextQuestion', async (roomCode) => {
        const room = await Room.findOne({ where: { roomCode } });
        const questions = await Question.findAll();

        if (room.currentIndex < questions.length - 1) {
            const nextIdx = room.currentIndex + 1;
            await Room.update({ currentIndex: nextIdx }, { where: { roomCode } });
            const nextQ = questions[nextIdx];
            io.to(roomCode).emit('nextQuestion', {
                question: nextQ.question,
                answers: [nextQ.option_a, nextQ.option_b, nextQ.option_c, nextQ.option_d],
                index: nextIdx
            });
        } else {
            const leaderboard = await Player.findAll({ where: { roomCode }, order: [['score', 'DESC']] });
            io.to(roomCode).emit('gameOver', leaderboard);
            // Xóa dữ liệu phòng sau khi kết thúc để nhẹ DB (tùy chọn)
        }
    });
});

server.listen(5000, () => console.log('🚀 Server mượt mà tại port 5000'));