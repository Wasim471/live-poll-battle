import { useState } from "react";
import { socket } from "../utils/socket";

const JoinRoom = ({ username, setRoomCode }) => {
    const [code, setCode] = useState("");

    const handleJoin = () => {
        socket.emit("join-room", { roomCode: code, username }, ({ success, error }) => {
            if (success) setRoomCode(code);
            else alert(error);
        });
    };

    return (
        <div className="poll-buttons">
            <input
                placeholder="Room Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
            />
            <button onClick={handleJoin}>Join Room</button>
        </div>
    );
};

export default JoinRoom;