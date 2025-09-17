import { useState } from "react";

function OtherOtherComponent() {

    const [car, setCar] = useState(
            { year: 2024, make: "Ford", model: "Mustang" }
    );

    const [htmlContent, setHtmlContent] = useState("<h1>Olá!</h1><p>Digite seu HTML aqui.</p>");


    function handleYearChange(e) {
        setCar(car => ({...car, year: e.target.value}));
    }
    function handleMakeChange(e) {
        setCar(car => ({...car, make: e.target.value}));
    }
    function handleModelChange(e) {
        setCar(car => ({...car, model: e.target.value}));
    }

    function createMarkup() {
        return { __html: htmlContent };
    }

    return (<div>
        <p>Your favorite car is: {car.year} {car.make} {car.model}</p>

        <input type="number" value={car.year} onChange={handleYearChange}/>
        <br />
        <input type="text" value={car.make} onChange={handleMakeChange}/>
        <br />
        <input type="text" value={car.model} onChange={handleModelChange}/>

        <br />
        <textarea 
                value={htmlContent}
                onChange={(e) => setHtmlContent(e.target.value)}
                style={{ width: '100%', height: '100px' }}
            >
            </textarea>

            <h3>Conteúdo Renderizado:</h3>
            <div dangerouslySetInnerHTML={createMarkup()} />
    </div>);
}


export default OtherOtherComponent;