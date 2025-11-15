import React, {useContext} from 'react';
import {User} from './App'
function Address(props) {
    const data=useContext(User)
   console.log()
    return (
        <div>

            <h2>Address :</h2>
            <h2>Sri krishna College of Technology</h2>
            <h2>Arevoli Nagar</h2>
            <h3>Kovaipudur</h3>
            <h4>{data[0].role}{data[1].role}
            </h4>
            {/*{data.map()}*/}
        </div>
    );
}

export default Address;