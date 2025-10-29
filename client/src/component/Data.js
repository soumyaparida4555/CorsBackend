import { useEffect, useState } from "react";
import url from "../utills/Constraint";

const Data=()=>{
    
    const [gData,setgData]=useState([]);

    useEffect(()=>{
      getData();
    },[])

async function getData()
{
    const ftch =await fetch(url);
    const jsn= await ftch.json();

      console.log(jsn?.users);

    setgData(jsn?.users);
   
}



    return (
    <div>
     
     {
        gData.map((e)=>{
          const {firstName,gender,age,image}=e;
            
        return(
            <div key={e.id}>   
               <h1>{firstName}</h1>
              <h2>{gender}</h2>
              <h3>{age}</h3>
              <img src={image}></img>
              </div>
            
        )
        }
        )
     }
    

    </div>

    )
}


export default Data;