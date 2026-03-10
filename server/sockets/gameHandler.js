// server/sockets/gameHandler.js
module.exports = (io) => {
  io.on('connection', (socket) => {
    
    // 1. Tạo phòng
    socket.on('createRoom', async (username) => {
      const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      const room = new Room({
        roomCode,
        hostId: socket.id,
        players: [{ username, socketId: socket.id }]
      });
      await room.save();
      socket.join(roomCode);
      socket.emit('roomCreated', roomCode);
    });

    // 2. Tham gia phòng
    socket.on('joinRoom', async ({ roomCode, username }) => {
      const room = await Room.findOne({ roomCode });
      if (room && room.status === 'LOBBY') {
        room.players.push({ username, socketId: socket.id });
        await room.save();
        socket.join(roomCode);
        io.to(roomCode).emit('playerJoined', room.players);
      } else {
        socket.emit('error', 'Phòng không tồn tại hoặc đã bắt đầu');
      }
    });

    // 3. Bắt đầu game
    socket.on('startGame', async (roomCode) => {
      const room = await Room.findOne({ roomCode }).populate('questions');
      room.status = 'PLAYING';
      await room.save();
      
      // Gửi câu hỏi đầu tiên cho tất cả
      io.to(roomCode).emit('nextQuestion', {
        question: room.questions[0].question,
        answers: room.questions[0].answers,
        index: 0,
        total: room.questions.length
      });
    });

    // 4. Xử lý trả lời (Quan trọng: Bảo mật & Tính điểm)
    socket.on('submitAnswer', async ({ roomCode, answerIndex, timeLeft }) => {
      const room = await Room.findOne({ roomCode }).populate('questions');
      const player = room.players.find(p => p.socketId === socket.id);
      
      if (player && !player.isAnswered) {
        const currentQ = room.questions[room.currentQuestionIndex];
        
        // Kiểm tra đúng/sai trên Server
        if (currentQ.correctAnswer === answerIndex) {
          // Tính điểm dựa trên tốc độ (Ví dụ: 1000đ cơ bản + bonus thời gian)
          player.score += 1000 + (timeLeft * 50);
        }
        player.isAnswered = true;
        await room.save();

        // Kiểm tra xem tất cả đã trả lời chưa
        const allAnswered = room.players.every(p => p.isAnswered);
        if (allAnswered) {
          io.to(roomCode).emit('questionEnded', room.players.sort((a,b) => b.score - a.score));
        }
      }
    });
  });
};