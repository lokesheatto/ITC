import React, {useEffect, useState} from 'react';
import axios from 'axios';
function GetData(props) {
const[load,setLoad] = useState([]);

  useEffect(() => {getDATA();},[postData])
    function getDATA(){
        axios.get("http://localhost:3001/IT")
            .then(res=>setLoad(res.data))
            .catch(err=>console.log(err));

    }

    const addData ={
        name:"praveen",
        section:"ITB"
    }
    function postData(){
        axios.post("http://localhost:3001/IT", {addData})

    }


    return (
        <div>
            {load.map((item)=>{
            const {id,addData} = item;
            const {name,section} = addData
                return (
                    <div>
                        Name : {name} || Section : {section}<br/>
                    </div>
                )
            })}
            <button onClick={getDATA}>GET DATA</button>
            <button onClick={postData}>POST DATA</button>
        </div>
    );
}

export default GetData;