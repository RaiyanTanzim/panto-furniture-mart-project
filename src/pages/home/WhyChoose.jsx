import React from "react";
import Button from "../../components/Button";

export default function WhyChoose() {
  return (
    <section className="section-container">
      <div className="my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-left items-center">
        <div>
          <h2 className="text-4xl font-bold">
            Why <br /> Choosing Us
          </h2>
        </div>
        <div>
          <h3 className="font-bold my-2 text-xl">Luxury facilities</h3>
          <p className="font-normal text-lg text-gray-500 mb-2">
            The advantage of hiring a workspace with us is that givees you
            comfortable service and all-around facilities.
          </p>
          <Button text="More Info" />
        </div>
        <div>
          <h3 className="font-bold my-2 text-xl">Affordable Price</h3>
          <p className="font-normal text-lg text-gray-500 mb-2">
            You can get a workspace of the highst quality at an affordable price
            and still enjoy the facilities that are oly here.
          </p>
          <Button text="More Info" />
        </div>
        <div>
          <h3 className="font-bold my-2 text-xl">Many Choices</h3>
          <p className="font-normal text-lg text-gray-500 mb-2">
            We provide many unique work space choices so that you can choose the
            workspace to your liking.
          </p>
          <Button text="More Info" />
        </div>
      </div>
    </section>
  );
}
