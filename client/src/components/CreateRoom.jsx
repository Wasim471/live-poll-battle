import { socket } from "../utils/socket";

const CreateRoom = ({ username, setRoomCode }) => {
    const handleCreate = () => {
        socket.emit("create-room", { username }, ({ roomCode }) => {
            setRoomCode(roomCode);
        });
    };

    return <button onClick={handleCreate}>Create Room</button>;
};

export default CreateRoom;