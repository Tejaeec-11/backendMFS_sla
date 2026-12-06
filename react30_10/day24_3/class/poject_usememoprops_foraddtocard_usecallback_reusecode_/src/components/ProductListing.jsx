import React from "react";
const ProductListing = ({datas,addtocard}) => {
console.log(datas);
  return (
    <>
      <div>
              <h1>{datas.title}</h1>
              <p>{datas.price}</p>
              <button onClick={()=>addtocard(datas)}>Add to cards</button>
      </div>
    </>
  );
};

export default React.memo(ProductListing);