# Live Poll Battle

A real-time poll application where users can create or join a poll room, vote on one of two options (e.g., "Cats vs Dogs"), and view live updates as votes are cast. Built using ReactJS (frontend) and NodeJS with WebSockets (backend).

---

##  Project Structure


/live-poll-battle
├── client/      # ReactJS frontend
└── server/      # NodeJS backend with WebSocket


---

##  Setup Instructions

### Prerequisites
- Node.js v18+
- npm (or yarn)

### 1. Clone the Repository
bash
git clone https://github.com/your-username/live-poll-battle.git
cd live-poll-battle


### 2. Setup Backend
bash
cd server
npm install
node server.js


Server will run on http://localhost:4000

### 3. Setup Frontend
bash
cd ../client
npm install
npm start


Frontend will run on http://localhost:3000

---

##  Features Implemented

###  Frontend (ReactJS)
- Users can enter a name and:
  - Create a new poll room, or
  - Join an existing room using a room ID
- Voting interface for "Cats vs Dogs"
- Real-time vote updates using WebSocket
- Voting is disabled after 60 seconds
- Local storage used to persist vote across page reloads
- Displays who the user is, the room ID, and voting status

###  Backend (NodeJS + WebSocket)
- WebSocket-based server using socket.io
- Room creation with unique ID (via uuid)
- Each room holds in-memory vote state
- Voting state is updated and broadcast to room participants
- 60-second timer to auto-close polls
- Supports multiple active rooms simultaneously

---

## Vote State Sharing & Room Management

The backend keeps all vote-related data in memory, with no database. Each poll room is keyed by a UUID and stores:
- Question text ("Cats vs Dogs")
- Vote counts for each option
- Connected users and whether they've voted
- A flag to indicate if voting has closed

When a user joins a room, their socket ID is registered to prevent duplicate votes. Voting actions are verified and then broadcast to everyone in the same room. A countdown timer is started on room creation and ends voting after 60 seconds.

This structure ensures all users in the same room see live updates and can't vote more than once.

---
