import { useEffect, useState } from "react";

const Timer = ({ setDisabled, isPollAnswered }) => {
    const [timeLeft, setTimeLeft] = useState(60);

    useEffect(() => {
        if (isPollAnswered) {
            setDisabled(true);
            return;
        }

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setDisabled(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isPollAnswered, setDisabled]);

    return <p className="timer">Time Left: {timeLeft}s</p>;
};

export default Timer;