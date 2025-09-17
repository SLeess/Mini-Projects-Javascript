import { useState, useEffect } from "react";

function WidthHeight(){
    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    function handleResize(){
        setHeight(window.innerHeight);
        setWidth(window.innerWidth);
    }
    useEffect(() => {
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        }
    }, []);

    useEffect(function(){
        document.title = `Width ${width}, Heigth ${height}`;
    }, [width, height]);

    return (
        <>
            <p>Width: {width}px</p>
            <p>Height: {height}px</p>
        </>
    );
}

export default WidthHeight;