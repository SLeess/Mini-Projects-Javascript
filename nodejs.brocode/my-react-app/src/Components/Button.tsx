function Button(){

    let count = 0;
    const handleClick = (name) => {
        if(count < 3){
            count++;
            alert("Hellow");
        } else{
            alert(`${name} stop click me`);
        }

        try {
            
            document.getElementById('3')!.textContent = String(count);
        } catch (error) {
            console.error(error);
        }
    };

    const handleClicker = (e) => {
        console.log(e);
        e.target.textContent = "Ouch";
    };

    return (
        <>
        {/* <button onClick={() => handleClick('leeanw')}> */}
        <button onDoubleClick={(e) => handleClicker(e)}>
            Click me 😊
        </button>
        <p id="3">{count}</p>
        </>
    );
}

export default Button;