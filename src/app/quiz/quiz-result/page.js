"use client";
import React, { useContext, useEffect } from "react";
import Styles from "./QuizResult.module.css";
import Navigation from "@/components/Navigation/Navigation.component";
import { CheckCircle, XCircle, HelpCircle, Clock, Target, BookOpen, TrendingUp } from "lucide-react";
import { QuizSessionContext } from "../../context/QuizSessionContext";
import analyzeResponses from "@/app/workload/GenerateReport";
import Footer from "@/components/Footer/Footer.component";
import { ref, set } from "firebase/database";
import { firebaseDatabase } from "@/backend/firebaseHandler";
import { useRouter } from "next/navigation";
const QuizResult = () => {

    const [quizSession, setQuizSession] = useContext(QuizSessionContext);
    const router = useRouter();
    const { summary, topicFeedback, perQuestionReport, learningPlanSummary } = analyzeResponses(quizSession?.questionPaper, quizSession?.userDetails?.grade);
    const notAttempted = summary.totalQuestions - summary.attempted;


    useEffect(() => {
        if (!quizSession?.questionPaper) {
            return;
        }
        const reportRef = ref(firebaseDatabase, `NMD_2025/Reports/${quizSession?.userDetails?.phoneNumber}`);
        set(reportRef, {
            summary,
            generalFeedbackStringified: JSON.stringify({
                topicFeedback,
                perQuestionReport,
                learningPlanSummary,
            }),
            timestamp: new Date().toISOString(),
        }).then(() => {
            console.log("Report saved successfully");
        }).catch((error) => {
            console.error("Error saving report:", error);
        });
    }, [quizSession.questionPaper]);

    const parseLearningPlan = (text) => {
        const parts = text.split("Time Tip:");
        const nextSteps = parts[0] ? parts[0].split("\n- ").filter(item => item.trim().length > 0) : [];
        return {
            intro: nextSteps[0]?.split("\n")[0] || "",
            steps: nextSteps.map(s => s.replace(nextSteps[0]?.split("\n")[0], "").trim()).filter(s => s),
            timeTips: parts[1] ? parts[1].split("\n- ").filter(item => item.trim().length > 0) : []
        };
    };

    const learningPlan = parseLearningPlan(learningPlanSummary);

    return (
        <div className={Styles.quizResultContainer}>
            <Navigation />

            <div className={Styles.quizResultContent}>


                <header className={Styles.header}>
                    <div className={Styles.headerContent}>
                        <div className={Styles.userDetails}>
                            <span>{quizSession?.userDetails?.name}</span>
                            <span>|</span>
                            <span>{quizSession?.userDetails?.grade}</span>
                            <span>|</span>
                            <span>{quizSession?.userDetails?.phoneNumber}</span>
                        </div>
                        <h1 className={Styles.title}>Math Skill Report – Number Series</h1>
                        <p className={Styles.subtitle}>
                            {summary.correct} correct out of {summary.attempted} attempted
                        </p>
                        <div className={Styles.badges}>
                            <span className={Styles.badge}>Total Questions: {summary.totalQuestions}</span>
                            <span className={Styles.badge}>Attempted: {summary.attempted}</span>
                        </div>
                    </div>
                    <div className={Styles.accuracyCircle}>
                        <div className={Styles.circleInner}>
                            <span className={Styles.circlePercent}>{summary.accuracyPercent}%</span>
                            <span className={Styles.circleLabel}>Accuracy</span>
                        </div>
                        <svg viewBox="0 0 36 36" className={Styles.circularChart}>
                            <path className={Styles.circleBg} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className={Styles.circle} strokeDasharray={`${summary.accuracyPercent}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                    </div>
                </header>

                <section className={Styles.statsGrid}>
                    <div className={Styles.statCard}>
                        <div className={Styles.statIcon}><Target size={24} /></div>
                        <div className={Styles.statValue}>{summary.accuracyPercent}%</div>
                        <div className={Styles.statLabel}>Accuracy</div>
                    </div>
                    <div className={`${Styles.statCard} ${Styles.correct}`}>
                        <div className={Styles.statIcon}><CheckCircle size={24} /></div>
                        <div className={Styles.statValue}>{summary.correct}</div>
                        <div className={Styles.statLabel}>Correct Answers</div>
                    </div>
                    <div className={`${Styles.statCard} ${Styles.wrong}`}>
                        <div className={Styles.statIcon}><XCircle size={24} /></div>
                        <div className={Styles.statValue}>{summary.wrong}</div>
                        <div className={Styles.statLabel}>Wrong Answers</div>
                    </div>
                    <div className={`${Styles.statCard} ${Styles.neutral}`}>
                        <div className={Styles.statIcon}><HelpCircle size={24} /></div>
                        <div className={Styles.statValue}>{notAttempted}</div>
                        <div className={Styles.statLabel}>Not Attempted</div>
                    </div>
                </section>

                <section className={Styles.section}>
                    <h2 className={Styles.sectionTitle}>Topic Feedback</h2>
                    {Object.entries(topicFeedback).map(([topic, data]) => (
                        <div key={topic} className={Styles.topicCard}>
                            <div className={Styles.topicHeader}>
                                <h3 className={Styles.topicName}>{topic}</h3>
                                <div className={Styles.topicStats}>
                                    <span className={Styles.topicCorrect}>Correct: {data.correctCount}</span>
                                    <span className={Styles.topicDivider}>|</span>
                                    <span className={Styles.topicWrong}>Wrong: {data.wrongCount}</span>
                                </div>
                            </div>
                            <div className={Styles.progressBarContainer}>
                                <div
                                    className={Styles.progressBar}
                                    style={{ width: `${(data.correctCount / (data.correctCount + data.wrongCount)) * 100}%` }}
                                ></div>
                            </div>
                            <div className={Styles.feedbackGrid}>
                                <div className={Styles.feedbackBlock}>
                                    <h4 className={Styles.feedbackTitle}><TrendingUp size={16} /> What you’re doing well</h4>
                                    <p className={Styles.feedbackText}>{data.positiveFeedback}</p>
                                </div>
                                <div className={Styles.feedbackBlock}>
                                    <h4 className={Styles.feedbackTitle}><Target size={16} /> What you can improve</h4>
                                    <p className={Styles.feedbackText}>{data.improvementFeedback}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </section>


                <section className={Styles.section}>
                    <h2 className={Styles.sectionTitle}>Question-wise Performance</h2>
                    <div className={Styles.questionList}>
                        {perQuestionReport.map((q) => (
                            <div key={q.questionId} className={Styles.questionCard}>
                                <div className={Styles.questionLeft}>
                                    <p className={Styles.questionText}>{q.question}</p>
                                    <span className={Styles.topicTag}>{q.topic}</span>
                                </div>
                                <div className={Styles.questionMiddle}>
                                    <div className={Styles.answerRow}>
                                        <span className={Styles.answerLabel}>Correct Answer:</span>
                                        <span className={Styles.correctAnswer}>{q.correctAnswer}</span>
                                    </div>
                                    <div className={Styles.answerRow}>
                                        <span className={Styles.answerLabel}>Your Answer:</span>
                                        <span className={`${Styles.userAnswer} ${q.isCorrect ? Styles.textGreen : (q.attempted ? Styles.textRed : Styles.textGray)}`}>
                                            {q.userAnswer || "—"}
                                        </span>
                                    </div>
                                </div>
                                <div className={Styles.questionRight}>
                                    <div className={`${Styles.statusBadge} ${q.isCorrect ? Styles.statusCorrect : (q.attempted ? Styles.statusWrong : Styles.statusSkipped)}`}>
                                        {q.isCorrect ? <CheckCircle size={16} /> : (q.attempted ? <XCircle size={16} /> : <HelpCircle size={16} />)}
                                        <span>{q.isCorrect ? "Correct" : (q.attempted ? "Wrong" : "Not Attempted")}</span>
                                    </div>
                                    <div className={Styles.timeTaken}>
                                        <Clock size={14} />
                                        <span>{q.timeTaken !== null ? `${q.timeTaken}s` : "N/A"}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


                <section className={Styles.section}>
                    <h2 className={Styles.sectionTitle}>Learning Plan for You</h2>
                    <div className={Styles.learningPlanCard}>
                        <div className={Styles.learningPlanHeader}>
                            <BookOpen className={Styles.learningIcon} size={24} />
                            <h3 className={Styles.learningTitle}>Guidance & Next Steps</h3>
                        </div>

                        <div className={Styles.learningContent}>
                            <p className={Styles.learningIntro}>{learningPlan.intro}</p>

                            <div className={Styles.learningSection}>
                                <h4 className={Styles.learningSubTitle}>Next Steps</h4>
                                <ul className={Styles.learningList}>
                                    {learningPlan.steps.map((step, index) => (
                                        <li key={index}>{step}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className={Styles.learningSection}>
                                <h4 className={Styles.learningSubTitle}>Time Tip</h4>
                                <ul className={Styles.learningList}>
                                    {learningPlan.timeTips.map((tip, index) => (
                                        <li key={index}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

            </div >

            <Footer />
        </div >
    );
};

export default QuizResult;