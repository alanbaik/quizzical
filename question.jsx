import { decode } from 'html-entities';
import { clsx } from 'clsx'

export default function Question({ question, finish, onAnswer }) {
    const buttons = question.answers.map(an => {
        const answer = decode(an)
        return (
            <button
                key={answer}
                onClick={() => onAnswer(question.id, answer)}
                className={clsx({
                    selected: question.selected === answer,
                    correct: finish && answer === question.correct,
                    wrong: finish && question.selected === answer && answer !== question.correct
                })}
            >
                {answer}
            </button>
        )
    })

    return (
        <div className="question">
            <label>{decode(question.question)}</label>
            <div className="btn-container">
                {buttons}
            </div>
            <div className="line"></div>
        </div>
    )
}
