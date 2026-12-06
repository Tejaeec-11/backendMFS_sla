
import React from "react";

const Employee = ({ employees }) => {

    console.log("Employee component rendering");

    return (
        <div>
            <h2>Employee Details</h2>

            {employees.map((emp) => (
                <div key={emp.id}>
                    <p>ID: {emp.id}</p>
                    <p>Name: {emp.name}</p>
                    <p>Role: {emp.role}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default React.memo(Employee);
