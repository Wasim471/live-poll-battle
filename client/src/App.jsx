import { useState } from "react";
import CreateRoom from "./components/CreateRoom";
import JoinRoom from "./components/JoinRoom";
import PollRoom from "./components/PollRoom";
import "./App.css"; 

function App() {
  const [username, setUsername] = useState("");
  const [roomCode, setRoomCode] = useState("");

  const handleNameSubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.username.value.trim();
    if (name) setUsername(name);
  };

  if (!username) {
    return (
      <div className="app-container">
        <h2 className="app-heading">Welcome to Live Poll Battle</h2>
        <form onSubmit={handleNameSubmit} className="app-form">
          <input
            name="username"
            placeholder="Enter your name"
            className="app-input"
            autoFocus
          />
          <button type="submit" className="app-button">Continue</button>
        </form>
      </div>
    );
  }

  if (!roomCode) {
    return (
      <div className="app-container">
        <h2 className="app-heading">Hello, {username}!</h2>
        <p className="app-subheading">Create a new room or join an existing one</p>
        <div className="app-room-options">
          <CreateRoom username={username} setRoomCode={setRoomCode} />
          <JoinRoom username={username} setRoomCode={setRoomCode} />
        </div>
      </div>
    );
  }

  return <PollRoom username={username} roomCode={roomCode} />;
}

export default App;