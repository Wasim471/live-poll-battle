const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { v4: uuidv4 } = require("uuid");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins (adjust for production)
    methods: ["GET", "POST"],
  },
});

// In-memory room state
const rooms = {}; // { roomCode: { users: [], votes: { A: 0, B: 0 } } }

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Create Room
  socket.on("create-room", ({ username }, callback) => {
    const roomCode = uuidv4().slice(0, 6).toUpperCase();

    rooms[roomCode] = {
      users: [username],
      votes: { A: 0, B: 0 },
    };

    socket.join(roomCode);
    console.log(`Room created: ${roomCode} by ${username}`);
    callback({ roomCode });
  });

  // Join Room
  socket.on("join-room", ({ roomCode, username }, callback) => {
    const room = rooms[roomCode];

    if (!room) {
      return callback({ success: false, error: "Room does not exist." });
    }

    room.users.push(username);
    socket.join(roomCode);
    console.log(`${username} joined room ${roomCode}`);

    callback({ success: true });

    // Optionally broadcast join message
    // io.to(roomCode).emit("user-joined", { username });
  });

  // Get current vote state
  socket.on("get-votes", ({ roomCode }, callback) => {
    const room = rooms[roomCode];
    if (!room) return callback({ A: 0, B: 0 });
    callback(room.votes);
  });

  // Cast Vote
  socket.on("cast-vote", ({ roomCode, option, username }) => {
    const room = rooms[roomCode];
    if (!room) return;

    if (room.votes[option] !== undefined) {
      room.votes[option] += 1;

      console.log(`${username} voted ${option} in ${roomCode}`);

      // Broadcast updated votes to the room
      io.to(roomCode).emit("update-votes", room.votes);
    }
  });

  // End Voting (if needed later)
  socket.on("end-voting", ({ roomCode }) => {
    io.to(roomCode).emit("end-voting");
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    // Optionally clean up users/rooms
  });
});

app.get("/debug/rooms", (req, res) => {
  res.json(rooms);
});

// Run the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
