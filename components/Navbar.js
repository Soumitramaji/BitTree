'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const showNavbar = ["/", "/generate"].includes(pathname);

  if (!showNavbar) return null;

  return (
    <nav className='bg-white w-[80vw] flex justify-between fixed top-10 right-[10vw] rounded-full p-4'>
      <div className="logo flex gap-20 items-center">
        <Link href={"/"}>
          <img
            className='h-6'
            loading="eager"
            src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
            alt="nav-desktop-logo"
          />
        </Link>

        <ul className='flex gap-10'>
          <Link href="/products" className=' text-gray-500 hover:text-gray-800  cursor-pointer'><li>Products</li></Link>
          <Link href="/templates" className=' text-gray-500 hover:text-gray-800  cursor-pointer'><li>Templates</li></Link>
          <Link href="/marketplace" className=' text-gray-500 hover:text-gray-800  cursor-pointer'><li>Marketplace</li></Link>
          <Link href="/learn" className=' text-gray-500 hover:text-gray-800  cursor-pointer'><li>Learn</li></Link>
          <Link href="/pricing" className=' text-gray-500 hover:text-gray-800  cursor-pointer'><li>Pricing</li></Link>
        </ul>
      </div>

      <div className='flex gap-2'>
        <button className="login bg-gray-300 font-bold p-4 rounded-lg">Log in</button>
        <button className="signup bg-black text-white font-bold p-4 rounded-full">Sign up free</button>
      </div>
    </nav>
  );
};

export default Navbar;
