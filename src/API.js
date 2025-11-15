import React, {useEffect, useState} from 'react';

function Api() {
    const [load,setLoad] = useState([]);
    useEffect(() => {getData()}, [postData]);
function getData() {
    fetch("http://localhost:3001/IT")
        .then(res => res.json())
        .then(data => setLoad(data))
        .catch(err => console.log(err));
}


const addData={
    id:"4",
    name:"sharan",
    section:"ITC"
}
 function postData(){
     fetch("http://localhost:3001/IT",{
         "method":"POST",
         "headers":{"Content-Type":"application/json"},
         "body":JSON.stringify(addData)
     })

 }
    return (
        <div>
            {load.map((i)=>(
                <>
                    {i.name} - {i.section}<br/>
                </>
            ))}
            <button onClick={getData}> GET DATA</button>
            <button onClick={postData}> POST DATA</button>
        </div>
    );
}

export default Api;