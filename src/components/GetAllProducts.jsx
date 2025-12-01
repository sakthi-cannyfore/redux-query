import React from "react";
import { useGetAllProductsQuery } from "../app/services/DummyData";

const GetAllProducts = () => {
  const { data, isError, isLoading } = useGetAllProductsQuery();

  if (isError) {
    return <h1>Something went Wrong</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  console.log(data.products);
  return (
    <div className="flex flex-col justify-center items-center">
      {data.products?.map((product, index) => (
        <div key={product.id}>
          <div className="w-[55rem] flex flex-col  justify-center items-center border bg-gray-200 hover:bg-gray-400 hover:text-white ">
            <h1 className="font-bold">{product.title}</h1>

            <p>{product.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GetAllProducts;
