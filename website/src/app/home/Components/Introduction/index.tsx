'use client'

import React, { useState, useRef } from "react";
import Link from 'next/link';
import { Poppins } from 'next/font/google';

const categories = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

const pictures = [
  "/images/phone-intro.png",
  "/images/iphone14.png",
  "/images/iphone143.png",
  "/images/iphone16.png",
  "/images/phone-intro.png",
];

const Main = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dotsContainerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex h-100 mt-15 ml-30">
      <div className={`${poppins.className} w-80 p-10 bg-gray-100 ml-auto`}>
        <nav>
          {categories.map((category, index) => (
            <div key={index} className="flex space-x-7 mb-2">
              <Link href={`#`}>
                {category}
              </Link>
            </div>
          ))}
        </nav>
      </div>

    
      <div className="flex-1 p-4">
        <div className={`${poppins.className} w-280 bg-black text-white p-6 rounded-lg flex items-center justify-between ml-10`}>
          <div>
            <div className="flex">
              <div>
                <img src="/images/apple-logo.png" alt="Apple Logo" className="w-10 h-13 mr-4 mb-5 ml-8" />
              </div>
              <div>
                <p className="mt-4 ml-3">iphone 14 Series</p>
              </div>
            </div>
            <p className="text-7xl ml-8 mb-4 font-semibold">Up to 10% </p>
            <p className="text-7xl ml-8 font-semibold">off Voucher</p>
            <button className={`${poppins.className} mt-16 ml-6 text-white text-lg px-4 py-2 rounded hover:bg-gray-200 underline`}>
              Shop Now →
            </button>
          </div>

      
          <div className="relative">
            <img
              src={pictures[selectedIndex]}
              alt="Picture"
              className="w-120 h-80"
            />

           
            <div
              ref={dotsContainerRef}
              className="absolute flex space-x-3 top-full mt-2 overflow-x-auto no-scrollbar max-w-full"
            >
              {pictures.map((_, index) => (
                <span
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`w-2 h-2 rounded-full cursor-pointer ${
                    selectedIndex === index ? "bg-red-500" : "bg-gray-400"
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter') setSelectedIndex(index); }}
                  aria-label={`Select picture ${index + 1}`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
