import React from "react";
import Image from "next/image";
import coffee2 from "./images/coffee2.png"
import coffee3 from "./images/coffee3.png"

export default function Home() {
  return (
    <div className="p-10 ">
      <h1 className="text-4xl text-center font-bold text-amber-800">
        SAU Coffee Cafe
        </h1>
        <h3 className="text-2xl text-center font-bold text-amber-800">
          ยินดีต้อนรับสู่ร้านกาแฟ
        </h3>
        <hr className="my-5 mx-10"/>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus 
          hic quaerat explicabo aut quidem placeat quam exercitationem delectus ut architecto dicta,
          id est blanditiis itaque sunt accusantium molestias aperiam animi.
        </p>
        <hr className="my-5 mx-10"/>
        <Image 
          src = "/coffee1.png"
          width = {200}
          height = {200}
          alt = "coffee"
        />
        <div className="flex my-5 gap-7 justify-center">
          <Image 
            src = {coffee2}
            width = {200}
            height = {200}
            alt = "coffee2"
          />
          <Image 
            src = {coffee3}
            width = {200}
            height = {200}
            alt = "coffee3"
          />
        </div>
        <Image 
          src = "/coffee1.png"
          width = {200}
          height = {200}
          alt = "coffee"
        />
    </div>
  );
}