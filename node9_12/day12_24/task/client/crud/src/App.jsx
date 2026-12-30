  import { useEffect, useMemo, useState } from "react";
  import axios from 'axios'
  const App = () => {

    const [taskdatas,setTaskDatas] = useState({tasktitle:"",usertask:"",taskdate:"",status:"Pending"})

    const [showDatas,setShowDatas] = useState([])


    const [editId,setEditID] = useState(null)

    const [search,setSearch] = useState("")


    const fetchDatas = async ()=>{
      try {

        const resDatas = await axios.get("http://localhost:5000/api/crud/gettask")

        //console.log(resDatas.data);

      const key = Object.keys(resDatas.data).find((e) => Array.isArray(resDatas.data[e]));

        //console.log(resDatas.data[key]);
        

        setShowDatas(resDatas.data[key])
        
        
      } catch (error) {

        alert(error.response.data.msg)
        
      }
    }


    useEffect(()=>{
      fetchDatas()
    },[])

    const handleChange = (e) => {

      const copy = {...taskdatas,[e.target.name]:e.target.value}

      setTaskDatas(copy)
      
    };


    const handleClick = async(e) => {
      

      try {
        e.preventDefault()

        const res = await axios.post("http://localhost:5000/api/crud/taskadd",taskdatas)
      
        alert(res.data.msg)

        setTaskDatas({tasktitle:"",usertask:"",taskdate:"",status:""})

        fetchDatas()

      } catch (error) {

        alert(error.response.data.msg)
        
      }

      
    };
  
  
    const formatDate = (date) => {

    const value = date?.isoDate ?? date;

    return typeof value === "string"
      ? value.split("T")[0]
      : "";

  };


    const EditDatas = (users) => {

      
    setTaskDatas({
      tasktitle: users.tasktitle,
      usertask: users.usertask,
      taskdate: formatDate(users.taskdate),
      status: users.status
    });
      setEditID(users._id)
      
    };
  

    const deleteDatas = async (userid)=>{


      try {

        const deletePro = await axios.delete(`http://localhost:5000/api/crud/deletetask/${userid}`)

        alert(deletePro.data.msg)

        fetchDatas()
        
      } catch (error) {

        alert(error.response.data.msg)
        
      }

    }


    const handleUpdate = async (e)=>{

      e.preventDefault()

      try {

        const updateDatas = await axios.put(`http://localhost:5000/api/crud/updatetask/${editId}`,taskdatas)

        alert(updateDatas.data.msg)

        setTaskDatas({tasktitle:"",usertask:"",taskdate:"",status:""})

        setEditID(null);

        fetchDatas()
        
      } catch (error) {
        alert(error.response.data.msg)
        
      }
    }


    const handleSerch = (e) => {

      setSearch(e.target.value)
      
    };



    const seraching = useMemo(()=>{

        let copy = [...showDatas]

        
        

        copy = copy.filter((e)=>e.tasktitle.toLowerCase().includes(search.toLowerCase()))

          return copy


    }, [fetchDatas,  search])


    


    return (
      <>
        <form>
          <input type="text" name="tasktitle" onChange={handleChange} value={taskdatas.tasktitle} placeholder="Enter the Title" />

          <input type="text" name="usertask" onChange={handleChange} value={taskdatas.usertask} placeholder="Enter the Task" />

          <input type="date" name="taskdate" onChange={handleChange} value={taskdatas.taskdate}  />

          <select name="status" value={taskdatas.status} onChange={handleChange}>
            <option value=""  disabled>Select One</option>
            <option value={"Pending"}>Pending</option>
            <option value="inprocess">In Process</option>
            <option value="Completed">Completed</option>
          </select>
          {editId==null?<button onClick={handleClick}>Add The Task</button>:<button onClick={handleUpdate}>Update The Task</button>}
          
        </form>


      <input type="text" onChange={handleSerch} />
        <section style={{display:"flex", justifyContent:"center", marginTop:"20px"}}>
          
          <div>
            <table border={2} cellPadding={5} cellSpacing={5} width={1000}>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Task Title</th>
                  <th>Task</th>
                  <th>Task Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {seraching.length==0?<tr>

                  <td colSpan={6}>No Datas Found</td>
                  
                </tr>:seraching.map((e,i)=>(
                  <tr key={i}>
                    <td>{i+1}</td>
                    <td>{e.tasktitle}</td>
                    <td>{e.usertask}</td>
                  <td>{e.taskdate?.isoDate?.split("T")[0] || "N/A"}</td>
                    <td>{e.status}</td>
                    <td><button onClick={()=>EditDatas(e)}>Edit</button> || <button onClick={()=>deleteDatas(e._id)}>Delete</button></td>
                  </tr>
                ))}
                
              </tbody>
            </table>
          </div>
        </section>
      </>
    );
  };

  export default App;