const ProductList = ({ datas }) => {
  return (
    <>
      <div>
        <h3>{datas.title}</h3>
        <p>Price: ${datas.price}</p>
        <p>Category: {datas.category}</p>
      </div>
    </>
  );
};

export default ProductList;
