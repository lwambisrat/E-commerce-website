"use client";

import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { Search } from 'lucide-react';

const Header = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <>
      <div className="bg-black text-white  p-2 flex justify-between items-center">
        <div className="pl-148">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</div> 
        <Link href="/shop" className="text-white mr-80 decoration-[#00000] underline text-lg">
          Shop Now
        </Link>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as any)}
          className="mr-48 p-1  rounded bg-black text-white"
        >
          <option value="en">English</option>
          <option value="sw">Kiswahili</option>
          <option value="en">French</option>
        </select>
      </div>
      <header className="shadow-lg width-200">
        <div className='shadow-lg p-4 flex justify-between items-center w-full'>
        <Link href="/" className="font-bold text-xl text-black ml-15">
          {t('logo')}
        </Link>
        <nav className="flex gap-15 pr-9">
          <Link href="/" className="text-black hover:underline text-lg">{t('home')}</Link>
          <Link href="/contact" className="text-black hover:underline text-lg">{t('contact')}</Link>
          <Link href="/about" className="text-black hover:underline text-lg">{t('about')}</Link>
          <Link href="/signup" className="text-black hover:underline text-lg ">{t('signup')}</Link>
        </nav>
        <div className="relative">
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            className="mr-34 pr-8 p-2 w-69  border border-gray-200 rounded " 
            style={{ color: '#000000' }}
          />
          <Search
            size={20}
            color="black"
            className="absolute left-62 top-1/2 transform -translate-y-1/2" 
          />
        </div>
        </div>
      </header>
    </>
  );
};

export default Header;