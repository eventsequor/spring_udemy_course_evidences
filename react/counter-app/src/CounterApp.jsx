import { useState } from "react";

export const CounterApp = () => {
    const [counter, setCounter] = useState(0);

    const counterIncrement = () => {
        setCounter(counter + 1);
    }

    return (
        <>
            <div>The value of counter is: {counter}</div>
            <button onClick={() => { counterIncrement() }}>Increise counter + 1</button>
            <button onClick={() => { setCounter((v) => 0); }}>Reset</button>
        </>
    );
};