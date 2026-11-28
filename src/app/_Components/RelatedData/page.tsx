"use client";
import { productscontext } from "@/app/context/productsContext";
import ProductCard from "../ProductCard/page";

import { useContext } from "react";

export default function RelatedData({ cat }: { cat: string }) {
  const { products } = useContext(productscontext);
  const results = products
    .filter((product) => product.category.name == cat)
    .slice(0, 3);

  if (results.length === 0) {
    return <></>;
  }

  return (
    <>
      {results.map((product) => (
        <ProductCard key={product._id} {...product} />
      ))}
    </>
  );
}
