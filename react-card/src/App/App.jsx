import UserGreeting from '../UserGreeting/UserGreeting.jsx';
import ShirtCard from '../ShirtCard/ShirtCard.jsx'
import PantsCard from '../PantsCard/PantsCard.jsx'
import ShoesCard from '../ShoesCard/ShoesCard.jsx'
import BackgroundRemover from '../BackgroundRemover/BackgroundRemover.jsx';


function App()
{
  return(
    <>  
      <UserGreeting isLoggedIn={true} />
      <BackgroundRemover />
      
      <ShirtCard />
      <PantsCard />
      <ShoesCard />
    </>
  );
}

export default App