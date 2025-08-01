import { useEffect, useState } from "react";
import { socket } from "../utils/socket";
import Timer from "./Timer";

const PollRoom = ({ username, roomCode }) => {
  const [votes, setVotes] = useState({ A: 0, B: 0 });
  const [voted, setVoted] = useState(
    localStorage.getItem(`${roomCode}-${username}`) !== null
  );
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    socket.on("update-votes", (data) => setVotes(data));
    socket.on("end-voting", () => {
      setDisabled(true);
    });
  }, []);

  const vote = (option) => {
    if (voted || disabled) return;
    socket.emit("cast-vote", { roomCode, option, username });
    localStorage.setItem(`${roomCode}-${username}`, option);
    setVoted(true);
  };

  return (
    <div className="poll-container">
      <h2 className="poll-heading">Room: {roomCode}</h2>
      <Timer
        disabled={disabled}
        setDisabled={setDisabled}
        isPollAnswered={voted}
      />
      <p className="poll-heading"> Choose your pet animal ?</p>
      <div className="poll-buttons">
        <button
          className={`poll-button ${
            voted && localStorage.getItem(`${roomCode}-${username}`) === "A"
              ? "selected"
              : ""
          }`}
          disabled={voted || disabled}
          onClick={() => vote("A")}
        >
          Cats ({votes.A})
        </button>

        <button
          className={`poll-button ${
            voted && localStorage.getItem(`${roomCode}-${username}`) === "B"
              ? "selected"
              : ""
          }`}
          disabled={voted || disabled}
          onClick={() => vote("B")}
        >
          Dogs ({votes.B})
        </button>
      </div>
      {voted && <p className="poll-message">You have already voted.</p>}
    </div>
  );
};

export default PollRoom;
