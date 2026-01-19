import { useState } from "react";

export default function Calculator () {
    const [display, setDisplay] =useState("0");
    const [number, setNumber] =useState();
    const [operation, setOperation] =useState(null);

    let handleNumberClick=(event)=>{
        const clickedNumber =event.target.textContent;
        let newDisplay;

        if(display==="0"){
           newDisplay= clickedNumber;
        }else {
            newDisplay = display + clickedNumber;
        }
        setDisplay(newDisplay);
    }

    const handleClear=()=>{
        setDisplay("0");
        setNumber();
        setOperation(null);
    }

    const handleOperation= (event) =>{
        const opBtn =event.target.value;
        currDisplay =number;
        operation =currDisplay;
        setDisplay("0");
    }

    return (
        <div>
            <h1>Calculator</h1>
            <div>{display}</div>
            <button onClick={handleNumberClick}>1</button>
            <button onClick={handleNumberClick}>2</button>
            <button onClick={handleNumberClick}>3</button>
            <button onClick={handleNumberClick}>4</button>
            <button onClick={handleNumberClick}>5</button>
            <button onClick={handleNumberClick}>6</button>
            <button onClick={handleNumberClick}>7</button>
            <button onClick={handleNumberClick}>8</button>
            <button onClick={handleNumberClick}>9</button>
            <button>+</button>
            <button>-</button>
            <button>/</button>
            <button>*</button>
            <button>=</button>
            <button onClick={handleClear}>Clear</button>
        </div>
    )
}