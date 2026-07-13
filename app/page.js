import Image from "next/image";
import Link from "next/link";
import Tracker from "../components/Tracker";

export default function Home() {
  return (
    <main>
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="bg-orange-200 flex flex-col gap-4 items-center justify-center">
          <p className="text-2xl font-extrabold text-amber-700">THE BEST URL SHORTENER.</p>
          <p className="font-stretch-50% text-amber-700">MOST STRAIGHT FORWARD.</p>
          <p className="font-mono text-amber-700">NO CREDENTIALS LIKE EMAIL, PHONE NO. REQUIRED.</p>
          <li className="flex gap-3">
          <Link href="/shorten">
            <button className="bg-orange-600 drop-shadow-lg border-amber-300 rounded-full p-2 text-white">Try now</button>
          </Link>
          <Link target="_blank" href="https://github.com/ARKCodes25">
            <button className="bg-orange-600 drop-shadow-lg border-amber-300 rounded-full p-2 text-white">GIThub</button>
          </Link>
          </li>
        </div>
        <div className="flex justify-start relative">
          <Image loading="eager" alt="cover-img" className="mix-blend-hardlight" fill={true} src={"/vector.jpg"}></Image>
        </div>
      </section>
      <Tracker/>
    </main>
  );
}
