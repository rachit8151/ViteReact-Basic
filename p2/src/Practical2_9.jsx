<title>Build a simple Quiz App where “Next” and “Previous” buttons update the current
question using state to track the index.</title>
import { useState } from 'react'

const Practical2_9 = () => {
    const questions = [
        "Capital of India?",
        "30 + 15 =?",
        "India's Natinoal Sport?",
        "0 / 3 =?",
        "India's National Bird?",
        "3 - 1 =?",
        "India's National Animal?",
        "10 * 2 =?",
        "India's National Flower?",
        "5 / 0 =?"
    ];
    const [pos, setPos] = useState(0);

    const handleNext = () => {
        if (pos < questions.length - 1) {
            setPos(pos + 1);
        }
    };

    const handlePrevious = () => {
        if (pos > 0) {
            setPos(pos - 1);
        }
    };

    return (
        <div>
            <h2>Quiz App</h2>
            <p>{questions[pos]}</p>
            <button onClick={handlePrevious} disabled={pos === 0}>Previous</button>
            <button onClick={handleNext} disabled={pos === questions.length - 1}>Next</button>
            <p>Question {pos + 1} of {questions.length}</p>
        </div>
    );
}
export default Practical2_9;