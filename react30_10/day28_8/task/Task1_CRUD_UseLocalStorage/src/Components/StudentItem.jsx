import React from "react";
const StudentItem = ({ data, handleEdit, handleDelete }) => {
  return (
    <tr>
      <td>{data.id}</td>
      <td>{data.name}</td>
      <td>{data.email}</td>
      <td>{data.age}</td>
      <td>{data.course}</td>

      <td>
        <button onClick={() => handleEdit(data)}>Edit</button>
        <button onClick={() => handleDelete(data.id)}>Delete</button>
      </td>
    </tr>
  );
};

export default React.memo(StudentItem);
