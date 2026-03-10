import React from 'react'
import { v4 as newId } from 'uuid';
import Question from './question'

export default function Quiz() {
    const [questions, setQuestions] = React.useState([])
    const [finish, setFinish] = React.useState(false)
    const correctAnswers = React.useRef(null)

    React.useEffect(fetchData, [])

    const isDisabled = !questions.every(q => q.selected !== null)
    const quesElements = questions.map(q => (
        <Question
            key={q.id}
            question={q}
            finish={finish}
            onAnswer={ansClick}
        />
    ))

    function fetchData() {
        fetch('https://opentdb.com/api.php?amount=5&type=multiple')
            .then(res => res.json())
            .then(data => {
                const curated = data.results.map(r => {
                    return ({
                        id: newId(),
                        question: r.question,
                        answers: [...r.incorrect_answers, r.correct_answer].sort((a, b) => 0.5 - Math.random()),
                        correct: r.correct_answer,
                        selected: null
                    })
                })
                setQuestions(curated)
            })
    }
    function ansClick(id, ans) {
        setQuestions(ques => {
            return ques.map(q => q.id === id ? { ...q, selected: ans } : q)
        })
    }
    function checkAnswer() {
        correctAnswers.current = questions.filter(q => q.selected === q.correct).length
        setFinish(true)
    }
    function runNewGame() {
        setFinish(false)
        fetchData()
    }

    if (questions.length === 0) {
        return <p>Loading...</p>
    }
    return <>
        <div className='questions-container'>
            {quesElements}
        </div>
        {
            !finish &&
            <button
                onClick={checkAnswer}
                disabled={isDisabled}
                className="btn-end"
            >
                Check answers
            </button>
        }
        {
            finish &&
            <div className='end'>
                <p>You scored {correctAnswers.current}/5 correct answers</p>
                <button onClick={runNewGame} className="btn-end">
                    Play Again
                </button>
            </div>
        }

    </>
}