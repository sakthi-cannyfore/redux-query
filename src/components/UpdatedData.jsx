import React from "react";
import { useUpdatedPoductByIdMutation } from "../app/services/DummyData";

const UpdatedData = ({ productId }) => {
  const [updatedPoductById, { data, isError, isLoading }] =
    useUpdatedPoductByIdMutation();

  if (isError) {
    return <h1>Error </h1>;
  }

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  const HandleChange = async () => {
    try {
      const updatedProduct = {
        title: "the updated successfully ",
      };

      await updatedPoductById({
        id: productId,
        updateProduct: updatedProduct,
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      {data?.title}

      <button
        className="bg-sky-300 text-white border p-1 rounded hover:bg-sky-500 hover:text-white"
        onClick={HandleChange}
      >
        Click to Update{" "}
      </button>
    </div>
  );
};

export default UpdatedData;
