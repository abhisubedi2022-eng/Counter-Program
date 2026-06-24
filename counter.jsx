import { useState } from "react";
// function List(){

//     const fruits = ["apple", "banana", "mango"];

//     const fruitItems = fruits.map(fruit => <li>{fruit}</li>);

//     return(
//         <div>
//             <h3>Fruits</h3>
//             <ul>{fruitItems}</ul>
//         </div>
//     );
// }

// function UserGreeting(props){
//     const userName  = "Abhi";

//     if(props.isLoggedIn){
//         return(<h1>Welcome back {userName}</h1>);
//     }
//     else{
//         return(<h1>Please login to continue</h1>);
//     }
// }


// function MyComponent(){
//     const [name, setName] = useState("Guest");

//     const updateName = () => {
//         setName("Abhi");
//     }
//     return(
//         <div>
//             <p>Name: {name}</p>
//             <button onClick={updateName}>Set Name</button>
//         </div>
//     )
// }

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
