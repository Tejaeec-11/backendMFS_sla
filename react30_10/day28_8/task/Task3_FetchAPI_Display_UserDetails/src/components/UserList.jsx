
import React from "react";
import UserCard from "./UserCard";

const UserList = ({ users }) => {
  return (
    <>
      <h2>User List</h2>
      {
      users.length === 0 ? (<h3>No Users Found</h3>) : (users.map((e) => (<UserCard key={e.id} data={e} />)))
      }
    </>
  );
};

export default React.memo(UserList);
