import { useState } from "react";

function ColorPicker(){
    
    const [color, setColor] = useState("#000000");
    const [textCopy, setTextCopy] = useState("Click for Copy");
    
    function handleColorPicker(event){
        setTextCopy("Click for Copy");
        setColor(event.target.value);
    };

    async function copyColor(){
        try {
            await navigator.clipboard.writeText(color);
            // alert('Text copied to clipboard');
            setTextCopy("# Text copied to clipboard");
        } catch (err) {
            alert('Failed to copy text: '+ err);
        }
    }

    return (
        <div style={{textAlign: "center",margin: "auto", marginTop: "25vh"}}>
            <h2> Select a Color</h2>
            <div style={{cursor: "pointer", minWidth: "150px",minHeight: "180px",width: "20vw",height: "20vw",border: "2px solid black",textAlign: "center",margin: "auto",display: "flex",flexDirection: "column",marginBottom: "15px", borderRadius: "25px", transition: "0.25 ease",}} className="color-view">
                <div onClick={copyColor} style={{backgroundColor: color, width: "100%", height: "90%",alignItems: "center", justifyContent: "center", display: "flex",borderRadius: "20px"}}>
                    <p style={{ color: "white", fontWeight: "bold", fontSize: "2em", fontFamily: "Arial, sans-serif"}}>
                        {textCopy}
                    </p>
                </div>
                <p>{color}</p>
            </div>
            <input type="color" onChange={handleColorPicker} style={{width: "150px",backgroundColor: "hsl(194, 83.50%, 76.30%)",boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",}}/>
        </div>
    );
}

export default ColorPicker;