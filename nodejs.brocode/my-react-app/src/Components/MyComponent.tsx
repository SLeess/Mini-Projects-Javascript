import React, {useState} from 'react';
import { set } from 'zod/v4';

function MyComponent()
{
    const [name, setName] = useState('Guest');
    const [age, setAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState(false);

    const updateName = () => {
        setName('Leanw');
    };
    
    const incrementAge = () => {
        setAge(age + 1);
    };

    const changeIsEmployed = () => {
        setIsEmployed(!isEmployed);
    }

    return(<div>
        <p>Name: {name}</p>
        <button onClick={() => updateName()}>Set name</button>
        <p>Age: {age}</p>
        <button onClick={() => incrementAge()}>Increment age</button>
        <p>Is employed: {isEmployed ? "Yes":"No"}</p>
        <button onClick={changeIsEmployed}>Increment age</button>
    </div>);
}

export default MyComponent;