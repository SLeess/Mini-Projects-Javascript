import { useState } from "react";

interface Car {
    ano: number;
    make: string;
    model: string;
}

function ArrayObjetcsState()
{
    const [carObjects, setCarObjects] = useState<Car[]>([
        // { ano: 2023, make: "Ford", model: "Mustang" },
        // { ano: 2024, make: "Honda", model: "Civic" },
        // { ano: 2022, make: "Toyota", model: "Corolla" },
    ]);

    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState('');
    const [carModel, setCarModel] = useState('');

    function handleAddCar()
    {
        const car = {
            ano: carYear,
            make: carMake,
            model: carModel,
        };

        setCarObjects(c => ([...c, car]));

        setCarMake(e => '');
        setCarModel(e => '');
        setCarYear(e => new Date().getFullYear());
    }

    function handleRemoveCar(i){
        setCarObjects(c => (c.filter((element /*_*/, index) => index !== i)));
    }

    function handleYearChange(event){
        setCarYear(event.target.value)
    }
    function handleMakeChange(event){
        setCarMake(event.target.value);
    }
    function handleModelChange(event){
        setCarModel(event.target.value);
    }

    return (
        <>
            <h1>List of car objects</h1>
            <ul>
                {
                    carObjects.map(
                        (e, index) => <li onClick={() => handleRemoveCar(index)} key={index}>{e.ano} {e.make} {e.model}</li>
                    )
                }
            </ul>
            <br />
            <input style={{display: "block", margin: "5px 20px 20px 10px"}} onChange={handleYearChange} value={carYear} id="Year" type="number" placeholder="Put the Year"/>
            <input style={{display: "block", margin: "5px 20px 20px 10px"}} onChange={handleMakeChange} value={carMake} id="Make" type="text" placeholder="Put the Make"/>
            <input style={{display: "block", margin: "5px 20px 20px 10px"}} onChange={handleModelChange} value={carModel} id="Model" type="text" placeholder="Put the Model"/>
            <button onClick={handleAddCar}>Add Car</button>
        </>
    );
}

export default ArrayObjetcsState;