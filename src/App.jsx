import { useState } from "react";
import Button from "./components/Button";
import './index.css'

function App(){

    const [state, setState] = useState(0)
    const [msg, setMsg] = useState("")

    function increase(){
        if(state<20){
             setState(state + 1);
             setMsg("")
        }  
        else{
            setMsg("Counter doesn't move more than 20")
        }
    }

    function decrease (){
        if(state>0){
            setState(state-1)
            setMsg("")
        }
        else{
            setMsg("Counter doesn't move less than Zero")
        }
    }

    return(
        <div className="bg-blue-500 min-h-screen p-10">
        <h1 className="flex justify-center text-4xl font-bold">Counter App</h1>
        <p className="flex justify-center text-2xl p-4">Value of count is : {state}</p>
        <div className="flex justify-center ">
            <Button Action="Increase" onButtonClick= {increase}/>
            <Button Action="decrease" onButtonClick={decrease}/>
        </div>
        <p className="flex justify-center">{msg}</p>
        </div>
    )
}

export default App