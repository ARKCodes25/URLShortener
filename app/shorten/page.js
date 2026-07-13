"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";

const Shorten = () => {
  const [URL, setURL] = useState("");
  const [ShortURL, setShortURL] = useState("");
  const [Generated, setGenerated] = useState("");

  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      URL: URL,
      ShortURL: ShortURL,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${ShortURL}`);
        setURL("");
        setShortURL("");
        console.log(result);
        alert(result.message);
      })
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h1 className="font-bold text-2xl m-2.5">Generate your short URLs.</h1>
      <div className="flex gap-5 m-2">
        <input
          onChange={(e) => {
            setURL(e.target.value);
          }}
          value={URL}
          className="w-2xl p-4 focus:outline-orange-800 border rounded-full"
          type="text"
          placeholder="Enter your URL"
        ></input>
        <input
          onChange={(e) => {
            setShortURL(e.target.value);
          }}
          value={ShortURL}
          className="w-xl p-4 focus:outline-orange-800 border rounded-full"
          type="text"
          placeholder="Enter your preferred short URL text"
        ></input>
        <button
          onClick={generate}
          className="bg-orange-600 drop-shadow-lg border-amber-300 rounded-full px-8 py-2 text-2xl text-white"
        >
          Generate
        </button>
      </div>
      {Generated && (
        <>
          <span className=" m-4 font-semibold text-lg">Your LINK</span>
          <code>
            <Link target="_blank" href={Generated}>
              {Generated}
            </Link>
          </code>
        </>
      )}
    </div>
  );
};

export default Shorten;
