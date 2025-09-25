import React from "react";
import experiencensImg from "../../assets/expricences.png";
import Button from "../../components/Button";

export default function Experiences() {
  return (
    <section className="section-container my-24 flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8">
      <div className="md:w-4/5 md:h-[641px]">
        <img
          src={experiencensImg}
          alt="Experiencens Image"
          className="h-full w-full"
        />
      </div>
      <div className="md:w-1/2">
        <h3 className="uppercase text-primary font-semibold text-lg mb-4">
          experiences
        </h3>
        <h2 className="capitalize text-4xl font-bold lg:w-2/3 mb-6">
          we provide you the best experience
        </h2>
        <p className="text-secondary mb-4 lg:w-4/5">
          You don’t have to worry about the result because all of these
          interiors are made by people who are professionals in their fields
          with an elegant and lucurious style and with premium quality materials
        </p>
        <Button text="More Info" />
      </div>
    </section>
  );
}
