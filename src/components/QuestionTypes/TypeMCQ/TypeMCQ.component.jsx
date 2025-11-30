"use client";
import React, { useEffect } from "react";
import Styles from "./TypeMCQ.module.css";
import { Button, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { ArrowRight } from "lucide-react";
import Timer from "@/components/Timer/Timer.component";

const TypeMCQ = ({ onClick, options, topic, question }) => {

    const [selectedOption, setSelectedOption] = React.useState(null);
    const timeTakeRef = React.useRef(null)

    const getTimeTaken = (time) => {
        timeTakeRef.current = time
    }

    useEffect(() => {
        setSelectedOption(null)
    }, [question])

    return (
        <div className={Styles.quizContainer}>
            <div className={Styles.questionContainer}>
                <Timer question={question} timerFinished={(time) => onClick(selectedOption, time)} getTimeTaken={getTimeTaken} />
                <p style={{ opacity: 0.5 }}>{topic}</p>
                <h3 className={Styles.question} dangerouslySetInnerHTML={{ __html: question }}></h3>
            </div>

            <RadioGroup className={Styles.optionContainer} onChange={(e) => setSelectedOption(e.target.value)} value={selectedOption}>
                {options.map((option) => (
                    <FormControlLabel key={option.value} value={option.value} label={option.label} control={<Radio />} />
                ))}
            </RadioGroup>

            <div className={Styles.nextButtonContainer}>
                <Button onClick={() => onClick(selectedOption, timeTakeRef.current)} size="large" endIcon={<ArrowRight />}>Next</Button>
            </div>
        </div>
    )
}


export default TypeMCQ;