import React from "react";

const ButtonReturn = ({ newdatas, count }) => {//child newdatas->parent data->data()->callback()->incremetn->ounterincrement() this is porps concept

    return (
        <>
       <h1>{count}</h1>
       <button onClick={newdatas}>Increment</button> {/* ButtonReturn component is receiving count through props, but you need to pass it from the parent component app. */}
        </>
    );
};

export default React.memo(ButtonReturn);
// React.memo → Helps prevent unnecessary child component renders.
// useCallback → Helps keep the same function reference when dependencies haven't changed.