import { useState } from "react";

function SimpleCounter(){
    const [count, setCount] = useState(0);

    const decreaseCount = () => {
        setCount(count - 1);
    }

    const resetCount = () => {
        setCount(0);
    }

    const increaseCount = () => {
        setCount(count + 1);
    }

    return(
        <div className="babal">
            <h2 className="myHeading">Counter Program</h2>
            <p className="counter">{count}</p>
            <button onClick={increaseCount}>Increase</button>
            <button onClick={resetCount}>Reset</button>
            <button onClick={decreaseCount}>Decrease</button>
        </div>
    );
}

export default SimpleCounter
