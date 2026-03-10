// server/models/Question.js
const questionSchema = new mongoose.Schema({
  question: String,
  answers: [String],
  correctAnswer: Number, // Index: 0, 1, 2, 3
});

// server/models/Room.js
const roomSchema = new mongoose.Schema({
  roomCode: { type: String, unique: true },
  hostId: String, // Socket ID của người tạo
  players: [{
    username: String,
    socketId: String,
    score: { type: Number, default: 0 },
    isAnswered: { type: Boolean, default: false }
  }],
  status: { type: String, enum: ['LOBBY', 'PLAYING', 'RESULTS', 'ENDED'], default: 'LOBBY' },
  currentQuestionIndex: { type: Number, default: 0 },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }]
});