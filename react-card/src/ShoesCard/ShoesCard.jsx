import '../Card/Card.css'
import { useState } from 'react'

function ShoesCard()
{
    const shoes = [
                    {name: "black_vans_knu_skool", id: 1, link: "https://images.stockx.com/images/Vans-Knu-Skool-Black-True-White-Youth.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1738008119"},
                    {name: "jordan_11_retro_north_carolina", id: 2, link: "https://images.stockx.com/images/Air-Jordan-11-Retro-Low-University-Blue-2026-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1784332827"},
                    {name: "ugg_tasman_2_slipper_chestnut", id: 3, link: "https://images.stockx.com/images/UGG-Tasman-II-Slipper-Chestnut-Womens-Product.jpg?fit=fill&bg=FFFFFF&w=300&h=214&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1763673305"},
                   ];
        
    const [shoesId, setShoesID] = useState(1);
    const shoesPicker = shoes.find(shoes => shoes.id === shoesId)


    // When the "right" button is clicked, the length of the props shoes becomes max, and the index is incremented by one and brought back to 1 when it reaches the max length of the shirts object array.
    function clickRightHandler()
    {
        // When the number of clicks is equal to the length of the shoes in the shirt object array, go back to index 1.
        setShoesID((shoesId + 1));
        
        if (shoesId == 3)
        {
            setShoesID(1);
        }
    }


    // When the "left" button is clicked, the length of the props shoes becomes max, and the index is decremented by one and brought back to max when it reaches 1.
    function clickLeftHandler()
    {
        let max = shoes.length;
        
        // When the number of clicks is equal to 1 (meaning it has reached the bottom) in the shirt object array, go back to the max length.
        setShoesID((shoesId - 1));
        if (shoesId == 1)
        {
            setShoesID(max);
        }
    }


    return(
        <>
            <div className="container">
                <button onClick={clickLeftHandler}>Left</button>

                <div className="clothing-card-container"> 
                    <img alt={shoesPicker.name} className="clothing-image" src={shoesPicker.link}></img>
                </div> 

                <button onClick={clickRightHandler}>Right</button>
            </div>
        </>
    );
}

export default ShoesCard

