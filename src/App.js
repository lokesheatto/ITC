import logo from './logo.svg';
import './App.css';
import Contact from "./Contact";
import {createContext} from "react";
import CounterApp from "./Reducers/CounterApp";
import Page from "./Redux/page";
import API from "./API";
import GetData from "./Axios/GetData";



export const User =createContext();

function App() {
    const mobile = "+91 98765 43210"
    const pin = "641 042"
    const student = [
        {
            name:"Arockia",
            email:"arockia.com",
            department:"IT",
            role:"Developer",
        },
        {
            name:"sundar",
            email:"sundar.com",
            department:"IT",
            role:"Tester",
        }
    ]
console.log(process.env.REACT_APP_NAME);

  return (
    <div className="App">
      {/*  <User.Provider value={student}>*/}
      {/*<Contact />*/}
      {/*  </User.Provider>*/}
      {/*  <CounterApp/>*/}

        {/*<CounterApp/>*/}
<Page/>


{/*        <API/>*/}
{/*<hr/>*/}
{/*        <GetData/>*/}
    </div>
  );
}

export default App;

//git updated by CLI
















