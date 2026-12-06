import React from "react";

const NavBar = ({count}) => {
  return (
    <>
    <div><div>Logo</div>
         <div>Carts Count {count}</div>
    </div>
    </>
  );
};

export default React.memo(NavBar);