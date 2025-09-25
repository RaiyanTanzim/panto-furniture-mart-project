import React, { useContext } from "react";
import { getImgUrl } from "../../utils/getImageUrl";
import Rating from "../../components/Rating";
import { GoPlus } from "react-icons/go";
import { CartContext } from "../../context/CartContext";

export default function ProductsCard({ product }) {
  const { addToCart } = useContext(CartContext);
  return (
    <div>
      <div className="bg-[#FAFAFA]">
        <img src={getImgUrl(`${product.imageUrl}`)} alt="" />
      </div>
      <div className="p-4 bg-white  shadow-sm ">
        <h4 className="text-base text-gray-500">{product.category}</h4>
        <h3 className="font-semibold text-xl text-gray-900">{product.name}</h3>
        <Rating rating={product.rating} />
        <div className="mt-2 flex justify-between items-center">
          <p className="text-secondary font-bold text-lg">
            <sup className="mr-1">$</sup>
            <span>{product.price}</span>
          </p>
          <button
            onClick={() => addToCart(product)}
            className="bg-secondary text-white rounded-full p-2 hover:bg-black/80 cursor-pointer"
          >
            <GoPlus className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}
