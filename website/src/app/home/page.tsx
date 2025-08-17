import Introduction from './Components/Introduction';
import NewArrival from './Components/NewArrival';
import EnhanceProduct from './Components/EnhanceProduct';
import Category from './Components/Category';
import SellProducts from './Components/SellProducts';
import Explore from './Components/Explore';
import FlashSales from './Components/FlashSales';


export default function HomePage() {
  return (
   <div>
      <Introduction />
      <FlashSales/>
      <Category/>
      <SellProducts/>
      <EnhanceProduct />
      <Explore/>
      <NewArrival />
     
     

    </div>
      
     
  );

}
