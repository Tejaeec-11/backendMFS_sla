import { useReducer } from "react";

const App = () => {

const stuReducer = (students,action) => {//1parameter code 
if(action.type == "Register") {
const newStduenst = {id:Date.now(),name:action.name, age:action.age }
    return [...students,newStduenst]
  }
  return students
};

const [students,dispatch] = useReducer(stuReducer,[])//2 parameter 1.stuReducer rule mela code and 2. empty [ ]for state ti store data

const handleRegister = (e) => {
e.preventDefault()//for refresh
const name = e.target.elements.stuname.value;
const age = e.target.elements.stuage.value
dispatch({type:"Register",name,age})
e.target.reset()//empty
};
 return (
    <>
      <form onSubmit={handleRegister}>
        <input type="text" name="stuname"  />
        <input type="text" name="stuage"  />
        <input type="submit" value={"Register"} />
      </form>
     <div>{students.length==0?(<h2>No Datas Found</h2>):(students.map((e,i)=>(
          <div key={i}>
            <h2>{e.name}</h2>
            <p>{e.age}</p>
          </div>
        )))}
      </div>
    </>
  );
};

export default App;