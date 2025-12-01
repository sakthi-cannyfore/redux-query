import React from "react";
import { useDeletedProductbyidMutation } from "../app/services/DummyData";

const DeleteProduct = ({ productId }) => {
  const [deletedProductbyid, { data, isError, isLoading }] =
    useDeletedProductbyidMutation();

  if (isError) {
    return <h1>ERROR</h1>;
  }

  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  const HandleDelete = async () => {
    await deletedProductbyid(productId);
    try {
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      {data?.title ? `${data?.title} is deleted successfully` : ""}
      <button
        onClick={HandleDelete}
        disabled={isLoading}
        className=" bg-green-400 text-white border p-1 hover:bg-green-300"
      >
        Delete Title
      </button>
    </div>
  );
};

export default DeleteProduct;
