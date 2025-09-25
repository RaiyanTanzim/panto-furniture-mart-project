import React from "react";
import materialImg1 from "../../assets/material1.png";
import materialImg2 from "../../assets/material2.png";
import materialImg3 from "../../assets/material3.png";
import Button from "../../components/Button";

export default function Materials() {
  return (
    <section className="section-container my-24 flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8">
      <div className="md:w-1/2">
        <h3 className="uppercase text-primary font-semibold text-lg mb-4">
          Materials
        </h3>
        <h2 className="capitalize text-4xl font-bold lg:w-2/3 mb-6">
          Very serious materials for making furniture{" "}
        </h2>
        <p className="text-secondary mb-4 lg:w-4/5">
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price{" "}
        </p>
        <Button text="More Info" />
      </div>
      <div className="md:w-1/2 grid grid-cols-2 md:items-end items-center">
        <div>
          <img src={materialImg1} alt="" />
          <img src={materialImg2} alt="" />
        </div>
        <div>
          <img src={materialImg3} alt="" className="w-full md:h-[641px]"/>
        </div>
      </div>
    </section>
  );
}
