
import React from "react";

const ExpenseList = ({ datas, deleteExpense }) => {

  return (
    <>
      <div>
        <h3>{datas.name}</h3>
        <p>Amount: ₹{datas.amount}</p>
        <p>Date: {datas.date}</p>

        <button onClick={() => deleteExpense(datas.id)}>
          Delete
        </button>
      </div>
    </>
  );
};

export default React.memo(ExpenseList);
