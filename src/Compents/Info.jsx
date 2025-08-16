import { useState } from "react";
import learn from "../Image/learn.png";
import grow from "../Image/Grow.png";

import practice from "../Image/practice.png";
export default function Info() {
  const [items, setItems] = useState([
    {
      id: 1,
      img: learn,
      name: "Learn",
      des: "injected humour, or non-characteristic words etc The first line.",
    },
    {
      id: 2,
      img: practice,
      name: "Practice",
      des: "injected humour, or non-characteristic words etc The first line.",
    },
    {
      id: 3,
      img: grow,
      name: "Grow",
      des: "injected humour, or non-characteristic words etc The first line.",
    },
  ]);
  return (
    <section>
      <div className="container">
        <div className="flex flex-col items-center justify-center mt-[100px] gap-4">
          <div>
            <p className="text-[#7eccb6] text-center">Ipsum used since</p>
            <h1 className="text-center font-libertinus font-semibold">
              Our Offer
            </h1>
            <p className=" text-center">
              during the Renaissance. The first line of Lorem Ipsum,<br></br>{" "}
              "Lorem ipsum dolor sit amet..", comes from{" "}
            </p>
          </div>

          <div className="flex flex-row relative ">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black -z-10"></div>
            {items.map((item) => (
              <div
                key={item.id}
                className="text-center  gap-2 flex flex-col items-center "
              >
                <img src={item.img} alt=""  className="bg-white"/>
                <h3>{item.name}</h3>
                <p>{item.des}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
