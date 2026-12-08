
import React from "react";
import StudentItem from "./StudentItem";

const StudentList = ({ students, handleEdit, handleDelete }) => {
  return (
    <>
      <h2>Student Details</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Age</th><th>Course</th><th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((e) => (
            <StudentItem
              key={e.id}
              data={e}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default React.memo(StudentList);


// Concepts covered: CRUD, LocalStorage, useState, useEffect, useRef, useMemo, useCallback, React.memo, props, spread, map, filter.
//Note: LocalStorage loading and saving are separate effects. The first save may write an empty array before the saved data is loaded. The implementation above needs a small initialization guard to guarantee existing records are never overwritten on initial load. Use the corrected initialization approach below if you are testing with existing LocalStorage data: load the initial state lazily using useState(() => JSON.parse(localStorage.getItem("students")) || []), and remove the loading effect.