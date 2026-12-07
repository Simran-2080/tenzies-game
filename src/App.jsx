import { useEffect, useRef, useState } from "react"
import Die from "./components/Die"
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

export default function App(){

    const [dice, setDice] = useState(() => generateAllDie());
    const neGameRef = useRef(null);

    const gameWon = dice.every(die => die.isHeld) &&
                    dice.every (die => die.value === dice[0].value)

    useEffect(()=>{
        if(gameWon){
            neGameRef.current.focus();
            const audio = new Audio("/win.mp3");
            audio.play();
        }
    }, [gameWon])

    function generateAllDie(){
        return new Array(10)
           .fill(0)
           .map(die => ({
            isHeld : false,
            value : Math.ceil(Math.random()*6),
            id : nanoid()
           }))
    }

    const allDieElements = dice.map(die => (
        <Die key = {die.id} {...die} holdDie = {() => holdDie(die.id)} />
    ))

    function holdDie(id){
        setDice(oldDice => oldDice.map(die => 
            die.id === id ?{
                ...die,
                isHeld : !die.isHeld
            } : die
        )
    )
    }

    function rollDice(){
        if(!gameWon){
            setDice(oldDice => oldDice.map(die => 
                die.isHeld ? die : {
                    ...die,
                    value : Math.ceil(Math.random()*6)
                }
            ))
        }
        else {
            setDice(generateAllDie())
        }
    }


    return(
        <main>
            {gameWon && <Confetti 
              numberOfPieces={2000}
              gravity={0.5}
              initialVelocityY={20}
              initialVelocityX={10}
              recycle={false}
            />}
            <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
            </div>
              <h1 className="title">Tenzies</h1>
              <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
            {allDieElements}
            </div>
            <button  className="roll-dice"  onClick={rollDice} ref = {neGameRef}>{gameWon ? "New Game" : "Roll"}</button>
        </main>
    )
}