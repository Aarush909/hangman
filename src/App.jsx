import Header from "./components/Header"
import Hangman from "./components/Hangman"
import { letters } from "./hangman"
import { useState , useEffect } from "react"
import Keyboard from "./components/Keyboard"
import clsx from "clsx"
import { words } from "./word"

export default function App(){

    const [currentWord, setCurrentWord] = useState(words[Math.floor(Math.random()*words.length)])

    // console.log(currentWord)

    const eachLetter = [...currentWord]

    const [selected , setSelected] = useState([])

    const wrongCount = selected.filter((word) => {
        return(!currentWord.includes(word))
    })

    const correctCount = selected.filter((word) => {
        return(currentWord.includes(word))
    })

    const isGameWon = eachLetter.every(letter => selected.includes(letter))

    const isGameLost = wrongCount.length > 6 

    const isGameOver = isGameWon || isGameLost 
    // console.log(isGameOver)

    // console.log(isGameWon);

    const alphabets = 'abcdefghijklmnopqrstuvwxyz'

    const vowels = 'aeiou'

    const hiddenWord = eachLetter.map((word,index) => {
        const exists = selected.includes(word)
        const notExists = !selected.includes(word)
        const existingWords = exists && word.toUpperCase()
        const missingWord = notExists && word
        const isVowel = vowels.includes(word)
        const miss = clsx({
            vowel : isVowel,
            missing: missingWord
        })
        return(
            isGameOver && isGameLost ? <h1 key={index} className={miss}>{word.toUpperCase()}</h1> :
            <h1 className={isVowel ? 'vowel' : null} key={index}>{existingWords}</h1>
        )
    })
    
    const chipElements = letters.map((data,index) => {
        const className = clsx({
            lost: wrongCount.length >= index+1
        })
        return(
        <Hangman name={data.name} className={className} backgroundColor ={data.backgroundColor} color={data.color} key={index}/>
    )
    })

    const keyboard = alphabets.split('').map((letter,index) => {
        const isGuessed = selected.includes(letter) 
        const isCorrect = isGuessed && currentWord.includes(letter)
        const isWrong = isGuessed && !currentWord.includes(letter)
        const className = clsx({
            correct:isCorrect,
            incorrect:isWrong
        })
        // isCorrect ? "correct" : isWrong ? "incorrect" : ""
        // console.log(letter,isGuessed)
        return(
            <Keyboard isGameOver = {isGameOver} key={index} alphabet ={letter} className={className} guess ={guessedLetter} />
        ) 
    })


    function guessedLetter(letter){
        setSelected(prev => 
            prev.includes(letter) ? prev : [...prev,letter]
        )
    }

    function startNewGame(){
        location.reload()
    } 



    return(
        <>
            <Header />
            {isGameOver?isGameWon ? 
            <section className='status' >
                <h1 className="status-won">You win! <br/>Well Done!!🎉</h1>
            </section>
            :
            <section className='status'>
                <h1 className="status-lost">Game over! <br />You lose!</h1>
            </section> : null
            }
            <section className="chips">
                {chipElements}
            </section>
            <section className="word">
                {hiddenWord}
            </section>
            <section className="keyboard">
                {keyboard}
            </section>
            {isGameOver && <section className="newgame">
                <button onClick={startNewGame}>New Game</button>
            </section>}
        </>
    )
}