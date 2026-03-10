import React from 'react'
import Quiz from './quiz'

export default function App() {
    const [isPlaying, setIsPlaying] = React.useState(false)
    
    function startQuiz() {
        setIsPlaying(true)
    }
    
    return (
        <main>
            {!isPlaying &&
            <section className="homePage">
                <h1>Quizzical</h1>
                <p>Prove your genius!</p>
                <button onClick={startQuiz}>Start quiz</button>
            </section>   
            }
            {isPlaying &&
                <section className="questionPage">
                    <Quiz />
                </section>  
            }
        </main>
    )
}