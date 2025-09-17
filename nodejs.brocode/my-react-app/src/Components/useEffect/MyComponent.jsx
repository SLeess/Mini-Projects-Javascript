import { use, useEffect, useState } from "react";

function MyComponent(){
    const [count, setCount] = useState(0);
    const [color, setColor] = useState("green");

    useEffect(function(){
        document.title = Math.trunc(Math.random() * 7);
        // document.title = count;
    }, [count, color]);

    //[count] faça isso apenas quando essa(s) variável(is) mudar(em)

    return (
        <>[]
            <p style={{
                color: color
            }}>Count: {count}</p>
            <button onClick={() => {
                setCount(c => c + 1);
            }}>Add</button>
            <button onClick={() => setCount(c => c - 1)}>Subtract</button>
            <button onClick={() => {
                setColor(c => c === "green" ? "red" :"green")
            }}>Change Color</button>
        </>
    );
}

export default MyComponent;