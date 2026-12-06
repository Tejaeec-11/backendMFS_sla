import React from "react";

const ProductListing = ({ datas, addtocarts }) => {
return (
    <>
        <div>
              <h1>{datas.title}</h1>
              <p>{datas.price}</p>
              <button onClick={()=>addtocarts(datas)}>Add to Carts</button>
      </div>
    </>
  );
};

export default React.memo(ProductListing);