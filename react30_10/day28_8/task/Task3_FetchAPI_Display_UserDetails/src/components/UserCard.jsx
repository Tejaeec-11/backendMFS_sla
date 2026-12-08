
import React from "react";

const UserCard = ({ data }) => {
  return (
    <>
<hr />
<h3>User ID: {data.id}</h3>
<p>Name: {data.name}</p>
<p>Email: {data.email}</p>
<p>Phone: {data.phone}</p>
<p>City: {data.address.city}</p>
<p>Company: {data.company.name}</p>
<hr />
    </>
  );
};

export default React.memo(UserCard);
