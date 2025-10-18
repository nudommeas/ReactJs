import React, { useEffect, useState } from "react";

function Product({ category }: { category: string }) {
  const [product, setProduct] = useState<string[]>([]);
  useEffect(() => {
    console.log("Fetching product in", category);
    setProduct(["Clothing", "HouseHold"]);
  }, [category]);
  useEffect(() => {
    document.title = "Product App";
  });
  return <div>Product</div>;
}

export default Product;
