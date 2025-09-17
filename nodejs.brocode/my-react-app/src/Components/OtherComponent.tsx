import { useState } from "react";

function OtherComponent(){
    const [name, setName] = useState("Guest");
    const [quantity, setQuantity] = useState(0);
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("Visa");
    const [shipping, setShipping] = useState('');

    function handleNameChange(event){
        setName(event.target.value);
    }


    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }
    function handleCommentChange(event){
        setComment(event.target.value);
    }

    function handlePaymentChange(event){
        setPayment(event.target.value);
    }

    function handleShippingChange(event){
        setShipping(event.target.value);
    }

    return (
        <>
            <input type="text" value={name} onChange={(e) => handleNameChange(e)}/>
            <p>Name: {name}</p>
            <hr />
            <input type="number" value={quantity} onChange={handleQuantityChange}/>
            <p>Quantity: {quantity}</p>
            <hr />
            <textarea name="" value={comment} placeholder="Enter delivery instructions" onChange={handleCommentChange}></textarea>
            <p>Comment: {comment}</p>

            <br />
            <select name="" value={payment} onChange={handlePaymentChange}>
                <option value="">Select an option</option>
                <option value="Visa">Visa</option>
                <option value="MasterCard">MasterCard</option>
                <option value="GiftCard">GiftCard</option>
            </select>
            <p>Payment: {payment}</p>
            <br />
            <label htmlFor="">
                <input type="radio" value="Pick up" checked={shipping === "Pick up"} onChange={handleShippingChange}/>
                Pick up
            </label>
            <label htmlFor="">
                <input type="radio" value="Delivery" checked={shipping === "Delivery"} onChange={handleShippingChange}/>
                Delivery
            </label>
            <p>
                shipping: {shipping}
            </p>
        </>
    );
}

export default OtherComponent;