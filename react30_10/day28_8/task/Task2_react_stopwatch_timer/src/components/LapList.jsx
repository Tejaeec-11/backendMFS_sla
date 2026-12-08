
import React from "react";

const LapList = ({ laps }) => {
  return (
    <>
      <h2>Lap Details</h2>
      {laps.map((e, index) => (
        <p key={index}>
          Lap {index + 1} : {e}
        </p>
      ))}
    </>
  );
};

export default React.memo(LapList);
