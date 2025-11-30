function analyzeResponses(responses) {
    const result = {
        summary: {
            totalQuestions: 0,
            attempted: 0,
            correct: 0,
            wrong: 0,
            accuracyPercent: 0
        },
        topicFeedback: {}, // topic -> { correctCount, wrongCount, positiveFeedback, improvementFeedback }
        perQuestionReport: [], // detailed per-question info
        timeReport: [], // { questionId, question, timeTaken }
        learningPlanSummary: "" // final human-readable plan
    };

    if (!Array.isArray(responses) || responses.length === 0) {
        result.learningPlanSummary = "No responses found. Try attempting a few questions to get a personalized learning plan.";
        return result;
    }

    result.summary.totalQuestions = responses.length;

    // Helper to safely normalize answers (string/number/null)
    const normalize = (value) => (value === null || value === undefined)
        ? ""
        : String(value).trim();

    // Step 1: Iterate and compute per-question stats
    responses.forEach((item) => {
        const {
            questionId,
            question,
            topic,
            answer,
            userAnswer,
            timeTaken
        } = item;

        const correctAnswer = normalize(answer);
        const givenAnswer = normalize(userAnswer);
        const attempted = givenAnswer !== "";

        let isCorrect = false;
        if (attempted) {
            result.summary.attempted += 1;
            isCorrect = (givenAnswer === correctAnswer);
            if (isCorrect) {
                result.summary.correct += 1;
            } else {
                result.summary.wrong += 1;
            }
        }

        // Track topic stats
        if (!result.topicFeedback[topic]) {
            result.topicFeedback[topic] = {
                correctCount: 0,
                wrongCount: 0,
                positiveFeedback: "",
                improvementFeedback: ""
            };
        }

        if (attempted) {
            if (isCorrect) {
                result.topicFeedback[topic].correctCount += 1;
            } else {
                result.topicFeedback[topic].wrongCount += 1;
            }
        }

        // Per-question report
        result.perQuestionReport.push({
            questionId,
            question,
            topic,
            correctAnswer,
            userAnswer: givenAnswer || null,
            attempted,
            isCorrect,
            timeTaken: typeof timeTaken === "number" ? timeTaken : null
        });

        // Time report
        result.timeReport.push({
            questionId,
            question,
            timeTaken: typeof timeTaken === "number" ? timeTaken : null
        });
    });

    // Step 2: Accuracy
    if (result.summary.attempted > 0) {
        result.summary.accuracyPercent = Math.round(
            (result.summary.correct / result.summary.attempted) * 100
        );
    } else {
        result.summary.accuracyPercent = 0;
    }

    // Step 3: Topic-wise feedback (customized messages)
    Object.keys(result.topicFeedback).forEach((topic) => {
        const t = result.topicFeedback[topic];
        const totalTopicAttempts = t.correctCount + t.wrongCount;
        const topicAccuracy = totalTopicAttempts === 0
            ? 0
            : (t.correctCount / totalTopicAttempts) * 100;

        // Positive feedback
        if (topicAccuracy >= 80) {
            t.positiveFeedback = `You are strong in ${topic}. You quickly understand patterns and apply them correctly.`;
        } else if (topicAccuracy >= 50) {
            t.positiveFeedback = `You have a fair understanding of ${topic}, and with a bit more practice you can master it.`;
        } else if (totalTopicAttempts > 0) {
            t.positiveFeedback = `You have started working on ${topic}. Keep practicing to build confidence.`;
        } else {
            t.positiveFeedback = `No attempts recorded in ${topic} yet. Try a few questions to gauge your understanding.`;
        }

        // Improvement feedback (only if there are wrong answers)
        if (t.wrongCount > 0) {
            if (topic === "Number Series") {
                t.improvementFeedback = "Work more on understanding the order of numbers, especially ‘before’ and ‘after’ numbers. Practice counting forwards and backwards from different starting points.";
            } else {
                t.improvementFeedback = `You need some improvement in ${topic}. Review the core concepts and solve a few guided practice problems.`;
            }
        } else {
            t.improvementFeedback = "No major issues noticed in this topic so far.";
        }
    });

    // Step 4: Learning plan summary (based on overall accuracy)
    const acc = result.summary.accuracyPercent;
    let plan = "";

    if (acc === 100) {
        plan += "Excellent work! You answered all the attempted questions correctly. 🎉\n\n";
        plan += "- Continue practicing slightly more challenging number series problems.\n";
        plan += "- Try mixed questions: ‘before’, ‘after’, and ‘between’ numbers.\n";
        plan += "- Introduce timed quizzes to maintain your speed and accuracy.";
    } else if (acc >= 70) {
        plan += "Good job! You have a strong foundation but there is still room to improve.\n\n";
        plan += "- Revise the mistakes you made and understand why the correct answer is different.\n";
        plan += "- Practice 10–15 more questions on ‘before’ and ‘after’ numbers daily.\n";
        plan += "- Mix very easy and slightly tricky questions to build confidence and speed.";
    } else if (acc > 0) {
        plan += "You’ve made a start, and this is a good step. Now let’s focus on building your basics.\n\n";
        plan += "- Start with simple counting: say and write numbers from 1 to 100.\n";
        plan += "- Practice questions like ‘number before’ and ‘number after’ using a number line or chart.\n";
        plan += "- Re-attempt the questions you got wrong and discuss them with a teacher/mentor if needed.";
    } else {
        plan += "No questions were answered yet, so we can’t judge your level.\n\n";
        plan += "- Try answering at least 5–10 questions on number series.\n";
        plan += "- Don’t worry about speed in the beginning—focus on understanding the pattern.\n";
        plan += "- Once you are comfortable, we can create a more detailed learning plan for you.";
    }

    // Add small note about time usage
    plan += "\n\nTime Tip:\n";
    plan += "- For questions you know well, try to reduce the time taken gradually.\n";
    plan += "- If a question feels confusing, it’s okay to take a bit longer and think calmly rather than guessing.";

    result.learningPlanSummary = plan;

    return result;
}


export default analyzeResponses;