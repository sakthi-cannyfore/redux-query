import React from "react";
import { useGetDatabyidQuery } from "../app/services/DummyData";

const GetDatabyID = () => {
  //   console.log(useGetDatabyIdQuery());

  const { data, isError, isLoading } = useGetDatabyidQuery(3);

  //   console.log("test", products);
  if (isError) {
    return <h1>Something Went Wrong!</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="border w-[20rem] flex flex-col justify-center items-center">
      {data.title}
      <div>
        <img src={data.images} className="w-[10rem]" />
      </div>
    </div>
  );
};

export default GetDatabyID;
