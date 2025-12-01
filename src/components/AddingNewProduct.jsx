import React from "react";
import { useGetByAddproductMutation } from "../app/services/DummyData";

const AddingNewProduct = () => {
  const [getByAddproduct, { data, isError, isLoading }] =
    useGetByAddproductMutation();

  if (isError) {
    return <h1>Error</h1>;
  }

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  const HandleChange = async () => {
    try {
      const newproduct = {
        id: 1,
        title: "sakthi",
        description: "sakthi added the new product's using the add button ",
      };
      await getByAddproduct(newproduct);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div className="flex flex-col justify-center items-center border ">
        <h1> {data?.id}</h1>
        <h1> {data?.title}</h1>
        <h1> {data?.description}</h1>
      </div>
      <button
        className="flex flex-col justify-center items-center bg-sky-400 text-white p-1 boorder rounded-md"
        onClick={HandleChange}
      >
        Add new product
      </button>
    </>
  );
};

export default AddingNewProduct;
