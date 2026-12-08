import '../Card/Card.css'
import { useState } from 'react'

function PantsCard()
{
    const pants = [
                    {name: "baggy_black_denim_jeans", id: 1, link: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2Fb1%2F26%2F69%2Fb126691b479aa460be36fde8922bcea8.jpg&f=1&nofb=1&ipt=0bdfa9924fb597b92f1175a9a56ca7937d9d50ddc52b7a92d577131f71204e04&ipo=images"},
                    {name: "baggy_mom_jeans", id: 2, link: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F2e%2F1d%2F90%2F2e1d90e54a74e76e23845b3bf18b37a0.jpg&f=1&nofb=1&ipt=64c3d653657a75de139ca737841b444cefc17d91b18fc16f543b6d03cbc8f2cd&ipo=images"},
                    {name: "vintage_gewaschene_jeans", id: 3, link: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F30%2Fb0%2F23%2F30b0239a5202689b01de917794f8d51f.jpg&f=1&nofb=1&ipt=7f1d85cdd46dfe6edd0eab249077f8c14b6bb428709fdd692599240d1f889e94&ipo=images"},
                   ];
        
    const [pantsId, setPantsID] = useState(1);
    const pantsPicker = pants.find(pants => pants.id === pantsId)


    // When the "right" button is clicked, the length of the props pants becomes max, and the index is incremented by one and brought back to 1 when it reaches the max length of the shirts object array.
    function clickRightHandler()
    {
        // When the number of clicks is equal to the length of the pants in the shirt object array, go back to index 1.
        setPantsID((pantsId + 1));
        
        if (pantsId == 3)
        {
            setPantsID(1);
        }
    }


    // When the "left" button is clicked, the length of the props pants becomes max, and the index is decremented by one and brought back to max when it reaches 1.
    function clickLeftHandler()
    {
        let max = pants.length;
        
        // When the number of clicks is equal to 1 (meaning it has reached the bottom) in the shirt object array, go back to the max length.
        setPantsID((pantsId - 1));
        if (pantsId == 1)
        {
            setPantsID(max);
        }
    }


    return(
        <>
            <div className="container">
                <button onClick={clickLeftHandler}>Left</button>

                <div className="clothing-card-container"> 
                    <img alt={pantsPicker.name} className="clothing-image" src={pantsPicker.link}></img>
                </div> 

                <button onClick={clickRightHandler}>Right</button>
            </div>
        </>
    );
}

export default PantsCard

