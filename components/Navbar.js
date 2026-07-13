import React from "react";
import Link from "next/link";
const Navbar = () => {
  return (
    <nav className="h-20 bg-orange-600 flex items-center justify-between px-3 text-white">
      <div className="lgo font-bold text-lg ">
        <Link href="/">BITLinks</Link>
      </div>
      <ul className="flex items-center gap-5 justify-center">
        <Link href="/">
          <li>HOME</li>
        </Link>
        <Link href="/about">
          <li>ABOUT</li>
        </Link>
        <Link href="/shorten">
          <li>SHORTEN</li>
        </Link>
        <Link href="/contact">
          <li>CONTACT</li>
        </Link>
        <li className="flex gap-3">
          <Link href="/shorten">
            <button className="bg-orange-500 drop-shadow-lg border-amber-300 rounded-full p-2">
              Try now
            </button>
          </Link>
          <Link target="_blank" href="https://github.com/ARKCodes25">
            <button className="bg-orange-500 drop-shadow-lg border-amber-300 rounded-full p-2">
              GIThub
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
