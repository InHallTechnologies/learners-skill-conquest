"use client";
import React from "react";
import Styles from "./Timer.module.css";


const Timer = ({ timerFinished, question, getTimeTaken }) => {
    const MAX_TIME = 60
    const [time, setTime] = React.useState(MAX_TIME);
    const timer = React.useRef(null);

    React.useEffect(() => {
        timer.current = setInterval(() => {
            setTime((prev) => prev - 1 < 0 ? 0 : prev - 1);
        }, 1000);
        return () => clearInterval(timer.current);
    }, []);

    React.useEffect(() => {
        if (time === 0) {
            timerFinished(MAX_TIME - time);
        }
        getTimeTaken(time);
    }, [time]);

    React.useEffect(() => {
        setTime(MAX_TIME)
    }, [question])

    return (
        <div className={Styles.timerContainer}>
            <p>00:{time}</p>
        </div>
    )
}

export default Timer;