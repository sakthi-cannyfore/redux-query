import React from "react";
import GetAllProducts from "./components/GetAllProducts";
import GetDatabyID from "./components/GetDatabyID";
import AddingNewProduct from "./components/AddingNewProduct";
import UpdatedData from "./components/UpdatedData";
import DeleteProduct from "./components/DeleteProduct";

const App = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      {/* <GetAllProducts /> */}
      {/* <GetDatabyID /> */}
      {/* <AddingNewProduct /> */}
      {/* <UpdatedData productId={4} /> */}
      <DeleteProduct productId={2} />
    </div>
  );
};

export default App;
