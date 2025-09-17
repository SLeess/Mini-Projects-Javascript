import React, {useState, useEffect, useRef} from "react";

function MyComponent()
{
    const ref = useRef(0);
    // let [number, setNumber] = useState(0);

    useEffect(() => {
        console.log("remder");
        // por estar sem array de condições, só vai aparecer quando o componente for resetado
    })

    function handleClick(){
        // setNumber(n => n+1);
        ref.current += 1;
        console.log(ref.current);
    }

    return (
        <>
            <button onClick={handleClick}>Click me</button>
        </>
    );
}

export default MyComponent;