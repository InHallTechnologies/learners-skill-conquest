"use client";
import React, { useEffect, useRef, useState } from "react";
import Styles from "./TypeUserInput.module.css";
import { Button, Input } from "@mui/material";
import { ArrowRight } from "lucide-react";
import Timer from "@/components/Timer/Timer.component";

const TypeUserInput = ({ onClick, topic, question }) => {

    const [inputValue, setInputValue] = useState("");
    const timeTakeRef = useRef(null)
    const handleChange = (character) => {
        setInputValue(state => `${state}${character}`)
    }

    const handleReset = () => {
        setInputValue("")
    }

    useEffect(() => {
        setInputValue("")
    }, [question])

    const getTimeTaken = (time) => {
        timeTakeRef.current = time
    }

    return (
        <div className={Styles.quizContainer}>
            <div className={Styles.questionContainer}>
                <Timer question={question} getTimeTaken={getTimeTaken} timerFinished={(time) => onClick(inputValue, time)} />
                <p style={{ opacity: 0.5 }}>{topic}</p>
                <h3 className={Styles.question} dangerouslySetInnerHTML={{ __html: question }}></h3>
            </div>

            <div className={Styles.optionContainer}>
                <Input disableUnderline value={inputValue} />
                <div className={Styles.keybord}>
                    <div className={Styles.keyboardRow}>
                        <Button onClick={_ => handleChange('/')}>/</Button>
                        <Button onClick={_ => handleChange('.')}>.</Button>
                        <Button onClick={_ => handleChange('-')}>-</Button>
                        <Button onClick={_ => handleChange('1')}>1</Button>
                        <Button onClick={_ => handleChange('2')}>2</Button>
                        <Button onClick={_ => handleChange('3')}>3</Button>
                        <Button onClick={_ => handleChange('4')}>4</Button>
                        <Button onClick={_ => handleChange('5')}>5</Button>
                        <Button onClick={_ => handleChange('6')}>6</Button>
                        <Button onClick={_ => handleChange('7')}>7</Button>
                        <Button onClick={_ => handleChange('8')}>8</Button>
                        <Button onClick={_ => handleChange('9')}>9</Button>
                        <div />
                        <Button onClick={_ => handleChange('0')}>0</Button>

                        <Button style={{ fontSize: "0.9rem", backgroundColor: "#ff00004a" }} onClick={handleReset}>Reset</Button>
                    </div>
                </div>
            </div>

            <div className={Styles.nextButtonContainer}>
                <Button onClick={_ => onClick(inputValue, timeTakeRef.current)} size="large" endIcon={<ArrowRight />}>Next</Button>
            </div>
        </div>
    )
}


export default TypeUserInput;