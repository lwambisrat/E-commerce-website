import Introduction from './Components/Introduction';
import NewArrival from './Components/NewArrival';
import TodaySection from './Components/TodaySection';
import ProductCarousel from './Components/TodaySection';
import EnhanceProduct from './Components/EnhanceProduct';
// import ExploreProducts from './Components/Explore';

export default function HomePage() {
  return (
    <>
      <Introduction />
      <TodaySection />
    
      <EnhanceProduct />
      <ProductCarousel/>
      <NewArrival />
     

      {/* <ExploreProducts/> */}
      
     
    </>
  );

}