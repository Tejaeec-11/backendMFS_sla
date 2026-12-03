import { useMemo, useState } from "react";

// inline custon hook mela wrtie logic ,idula js logic custom hook idu js
const doublethevalue = (num) => {
    for (let i = 0; i < 10000; i++){//delay agum large number 10000 so we usememo delay fast aga less 5 use fast irukum without use mommo
        console.log(i);
    }
    return num*2//retrun kela use pannla 
}


const UseMemoProcess = () => {//enga code start jsx
    console.log('running');
    const [number, setNumber] = useState(0)//text input
    const [theme,setTheme] = useState(false)//false ! irukum apo true agum sumbit button
    
const result = useMemo(() => {//usememo expresion use pannanum apo thaniya 
    return doublethevalue(number)//logic num retrun inga wrtie panni iruko
     },[number])

const handleChange = (e) => {//text input
   setNumber(e.target.value)
    };

const handleClick = () => {//handle click panna  black or grey  sumbit button
    setTheme(!theme)//true agum
    };
    const dark = {
    backgroundColor: "black"
    }
    const light = {
    backgroundColor: "gray"
    }

  return (
      <>
          <h1>{ number}</h1>
          <p>{result}</p>
          <input type="text" onChange={handleChange}/>
          <button onClick={handleClick}>Theme Change</button>
          <div style={theme?dark:light}>Box</div>
    </>
  );
};

export default UseMemoProcess;