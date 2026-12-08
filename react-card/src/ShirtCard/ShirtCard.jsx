import '../Card/Card.css'
import { useState } from 'react'

function ShirtCard()
{

    const shirts = [
                    {name: "spiderman_protector", id: 1, link: "https://www.pacsun.com/dw/image/v2/AAJE_PRD/on/demandware.static/-/Sites-pacsun_storefront_catalog/default/dwe2d5dbad/product_images/0097460120210NEW_00_052.jpg?sw=2000"},
                    {name: "starwars_phantom", id: 2, link: "https://www.pacsun.com/dw/image/v2/AAJE_PRD/on/demandware.static/-/Sites-pacsun_storefront_catalog/default/dw977f9756/product_images/0097460120175NEW_00_052.jpg?sw=2000"},
                    {name: "spiderman_brand_new_day", id: 3, link: "https://www.pacsun.com/dw/image/v2/AAJE_PRD/on/demandware.static/-/Sites-pacsun_storefront_catalog/default/dw437e43ff/product_images/0097603261813NEW_00_052.jpg?sw=2000"},
                   ];
    
    
    const [shirtId, setShirtID] = useState(1); 
    const shirtPicker = shirts.find(shirts => shirts.id === shirtId);
    

    // When the "right" button is clicked, the length of the props shirts becomes max, and the index is incremented by one and brought back to 1 when it reaches the max length of the shirts object array.
    function clickRightHandler()
    {
        // When the number of clicks is equal to the length of the shirts in the shirt object array, go back to index 1.
        setShirtID((shirtId + 1));
        
        if (shirtId == 3)
        {
            setShirtID(1);
        }
    }


    // When the "left" button is clicked, the length of the props shirts becomes max, and the index is decremented by one and brought back to max when it reaches 1.
    function clickLeftHandler()
    {
        let max = shirts.length;
        
        // When the number of clicks is equal to 1 (meaning it has reached the bottom) in the shirt object array, go back to the max length.
        setShirtID((shirtId - 1));
        if (shirtId == 1)
        {
            setShirtID(max);
        }
    }
    

    return(
        <>
            <div className="container">
                <button onClick={clickLeftHandler}>Left</button>

                <div className="clothing-card-container"> 
                    <img alt={shirtPicker.name} className="clothing-image" src={shirtPicker.link}></img>
                </div> 

                <button onClick={clickRightHandler}>Right</button>
            </div>
        </>
    );
}

export default ShirtCard;