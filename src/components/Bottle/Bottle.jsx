import React from "react";

const Bottle = ({ bottle }) => {
  console.log(bottle);

  return (
    <div
      style={{
        border: "2px solid skyblue",
        margin: "20px",
        width: "600px",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <img src={bottle.image} alt="" />
    </div>
  );
};

export default Bottle;
