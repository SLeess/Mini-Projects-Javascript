import { useState } from "react";

function Counter()
{
    const [value, setValue] = useState(0);

    const styles = {
        width: "150px",
        height: "50px",
        fontSize: "1.5em",
        fontWeight: "bold",
        margin: "0px 5px",
        backgroundColor: "hsl(197, 100%, 58%)",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    };

    return(
        <div style={{
                marginTop: "15px",
                textAlign: "center",
                fontFamily: "Arial, sans-serif",
            }}>
            <p style={{
                fontSize: "10em",
                marginTop: "0",
                marginBottom: "50px",
            }}>{value}</p>
            <button style={styles} onClick={() => setValue(value -1)}>-1</button>
            <button style={styles} onClick={() => setValue(0)}>Reset</button>
            <button style={styles} onClick={() => {
                setValue(value => value +1);
                // setValue(value => value +1);
                // setValue(value => value +1);
            }}>+1</button>
        </div>
    );
}

export default Counter;