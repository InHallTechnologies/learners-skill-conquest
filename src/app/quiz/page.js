"use client";
import TypeMCQ from "@/components/QuestionTypes/TypeMCQ/TypeMCQ.component";
import Styles from "./Quiz.module.css";
import TypeUserInput from "@/components/QuestionTypes/TypeUserInput/TypeUserInput.component";
import TypeTrueAndFalse from "@/components/QuestionTypes/TypeTrueAndFalse/TypeTrueAndFalse.component";
import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QuizSessionContext } from "../context/QuizSessionContext";
import { toast } from "react-toastify";
import getRandomInt from "../workload/GetRandomInt";
import GetGrade1Question from "@/questionBook/Grade1/GetGrade1Question";
import GetGrade10Question from "@/questionBook/Grade10/GetGrade10Question";

const Quiz = () => {
    const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
    const [questionPaper, setQuestionPaper] = useState([])
    const router = useRouter();
    const [quizContext, setQuizContext] = useContext(QuizSessionContext);
    //  https://ndm.learnersdigital.com/

    useEffect(() => {
        const randomInt = getRandomInt(0, 9);
        let gradeQuestionPaper = null;

        switch (quizContext.userDetails.grade) {
            case "Grade 1": {
                gradeQuestionPaper = { ...GetGrade1Question };
                break;
            }
            case "Grade 10": {
                gradeQuestionPaper = { ...GetGrade10Question };
                break;
            }
            default: {
                gradeQuestionPaper = { ...GetGrade1Question };
                break;
            }
        }




        const question1 = gradeQuestionPaper.q1[randomInt];
        const question2 = gradeQuestionPaper.q2[randomInt];
        const question3 = gradeQuestionPaper.q3[randomInt];
        const question4 = gradeQuestionPaper.q4[randomInt];
        const question5 = gradeQuestionPaper.q5[randomInt];
        const question6 = gradeQuestionPaper.q6[randomInt];
        const question7 = gradeQuestionPaper.q7[randomInt];
        const question8 = gradeQuestionPaper.q8[randomInt];
        const question9 = gradeQuestionPaper.q9[randomInt];
        const question10 = gradeQuestionPaper.q10[randomInt];
        const question11 = gradeQuestionPaper.q11[randomInt];
        const question12 = gradeQuestionPaper.q12[randomInt];
        const question13 = gradeQuestionPaper.q13[randomInt];
        const question14 = gradeQuestionPaper.q14[randomInt];
        const question15 = gradeQuestionPaper.q15[randomInt];
        const question16 = gradeQuestionPaper.q16[randomInt];
        const question17 = gradeQuestionPaper.q17[randomInt];
        const question18 = gradeQuestionPaper.q18[randomInt];
        const question19 = gradeQuestionPaper.q19[randomInt];
        const question20 = gradeQuestionPaper.q20[randomInt];
        const question21 = gradeQuestionPaper.q21[randomInt];
        const question22 = gradeQuestionPaper.q22[randomInt];
        const question23 = gradeQuestionPaper.q23[randomInt];
        const question24 = gradeQuestionPaper.q24[randomInt];
        const question25 = gradeQuestionPaper.q25[randomInt];
        const question26 = gradeQuestionPaper.q26[randomInt];
        const question27 = gradeQuestionPaper.q27[randomInt];
        const question28 = gradeQuestionPaper.q28[randomInt];
        const question29 = gradeQuestionPaper.q29[randomInt];
        const question30 = gradeQuestionPaper.q30[randomInt];

        // setQuestionPaper([question1, question2, question3, question4, question5, question6, question7, question8, ]);

        setQuestionPaper([question1, question2, question3, question4, question5, question6, question7, question8, question9, question10, question11, question12, question13, question14, question15, question16, question17, question18, question19, question20, question21, question22, question23, question24, question25, question26, question27, question28, question29, question30]);
    }, [quizContext])




    useEffect(() => {
        if (!quizContext.userDetails) {
            router.replace("/");
            toast.warning("Please start the assessment from home page");
            return
        }
    }, [quizContext.userDetails])


    const handleNext = (answer, time) => {
        const currentQuestion = { ...questionPaper[activeQuestionIndex] }
        currentQuestion.userAnswer = answer;
        currentQuestion.timeTaken = time;

        const newQuestionPaper = [...questionPaper];
        newQuestionPaper[activeQuestionIndex] = currentQuestion;

        setQuestionPaper(newQuestionPaper);

        if ((activeQuestionIndex + 1) >= questionPaper.length) {
            setQuizContext(state => ({ ...state, questionPaper: newQuestionPaper }));
            router.replace("quiz/quiz-result");
            return;
        }
        setActiveQuestionIndex(activeQuestionIndex + 1)
    }

    return (
        <div className={Styles.quizContainer}>
            {
                questionPaper[activeQuestionIndex]?.type === "mcq" ? <TypeMCQ onClick={handleNext} question={questionPaper[activeQuestionIndex].question} topic={questionPaper[activeQuestionIndex].topic} options={questionPaper[activeQuestionIndex].options} /> : null
            }
            {
                questionPaper[activeQuestionIndex]?.type === "userInput" ? <TypeUserInput onClick={handleNext} question={questionPaper[activeQuestionIndex].question} topic={questionPaper[activeQuestionIndex].topic} /> : null
            }
            {
                questionPaper[activeQuestionIndex]?.type === "trueAndFalse" ? <TypeTrueAndFalse onClick={handleNext} question={questionPaper[activeQuestionIndex].question} topic={questionPaper[activeQuestionIndex].topic} /> : null
            }
        </div>
    )
}

export default Quiz;


// const SAMPLE_QUESTION_PAPER = [
//     {
//         type: "mcq",
//         options: [
//             { value: "2", label: "2" },
//             { value: "3", label: "3" },
//             { value: "4", label: "4" },
//             { value: "5", label: "5" },
//         ],
//         question: "What will happen if I add 2+2asdasdsaDncvaoifnalAScmnisonasdadncasidnclaSKdcjbnasckjSNDCkjandsf",
//         topic: "Mathematics",
//         questionId: "sample1",
//         answer: "4",
//         userAnswer: null,
//         timeTaken: null
//     },
//     {
//         type: "userInput",
//         question: "What will happen if I add 2+2asdasdsaDncvaoifnalAScmnisonasdadncasidnclaSKdcjbnasckjSNDCkjandsf",
//         topic: "Mathematics",
//         questionId: "sample2",
//         answer: "11",
//         userAnswer: null,
//         timeTaken: null
//     },
//     {
//         type: "trueAndFalse",
//         question: "What will happen if I add 2+2asdasdsaDncvaoifnalAScmnisonasdadncasidnclaSKdcjbnasckjSNDCkjandsf",
//         topic: "Science",
//         questionId: "sample3",
//         answer: "true",
//         userAnswer: null,
//         timeTaken: null
//     },
// ]