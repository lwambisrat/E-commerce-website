'use client';
import { useRef } from 'react';

import {
 MdPhoneIphone,
 MdComputer,
 MdWatch,
 MdCameraAlt,
 MdHeadphones,
 MdSportsEsports,
 MdTablet,
 MdTv,
 MdSpeaker,
} from 'react-icons/md';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';


type Category = {
 name: string;
 icon: React.ComponentType<{ className?: string }>;
 active?: boolean;
};
const categories: Category[] = [
 { name: 'Phones', icon: MdPhoneIphone },
 { name: 'Computers', icon: MdComputer },
 { name: 'SmartWatch', icon: MdWatch },
 { name: 'HeadPhones', icon: MdHeadphones },
 { name: 'Gaming', icon: MdSportsEsports },
 { name: 'Tablet', icon: MdTablet },
 { name: 'Tv', icon: MdTv },
 { name: 'Speakers', icon: MdSpeaker },
 { name: 'Camera', icon: MdCameraAlt },
];
export default function HomePage() {
 const scrollRef = useRef<HTMLDivElement>(null);
 const scrollLeft = () => {
   scrollRef.current?.scrollBy({ left: -600, behavior: 'smooth' });
 };
 const scrollRight = () => {
   scrollRef.current?.scrollBy({ left: 600, behavior: 'smooth' });
 };
 return (
   <main className="font-poppins">
     <section className="px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 mb-22 mt-40">
       <div className="flex gap-2 mb-6  items-center">
         <div className="bg-red-600 w-3.5 h-8 rounded-sm ml-17"></div>
         <p className="text-red-600 text-sm sm:text-[16px] ml-4">Categories</p>
       </div>


       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
         <h2 className="text-xl sm:text-2xl font-semibold ml-17">Browse by Categories</h2>
         <div className="flex gap-4 sm:gap-10">
           <button
             onClick={scrollLeft}
             className="p-2 rounded hover:bg-gray-200"
             aria-label="Scroll Left"
           >
             <FaChevronLeft />
           </button>
           <button
             onClick={scrollRight}
             className="p-2 rounded hover:bg-gray-200"
             aria-label="Scroll Right"
           >
             <FaChevronRight />
           </button>
         </div>
       </div>


       <div
         ref={scrollRef}
         className="flex gap-6  overflow-x-auto scroll-smooth hide-scrollbar"
       >
         {categories.map(({ name, icon: Icon, active }) => (
           <div
             key={name}
             className={`flex-shrink-0 ml-17 w-44 sm:w-48 md:w-52 lg:w-46 xl:w-59 h-40 sm:h-44 md:h-48 lg:h-50 flex flex-col items-center justify-center border rounded-lg cursor-pointer transition text-[22px] sm:text-[25px] gap-2.5 ${
               active
                 ? 'bg-red-500 border-red-500 text-white'
                 : 'border-gray-300 text-gray-700'
             } hover:border-white hover:text-white hover:bg-red-400`}
           >
             <Icon className="text-4xl sm:text-5xl mb-2.5" />
             <span className="text-sm sm:text-[16px] font-medium text-center">{name}</span>
           </div>
         ))}
       </div>
     </section>
   </main>
 );
}
