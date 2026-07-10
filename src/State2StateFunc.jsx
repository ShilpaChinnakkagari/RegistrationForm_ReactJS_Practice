import {useState} from "react";

export function StateChange(){
    const initialVble = {
        name : "Shilpa",
    };
    const [vble, setState] = useState(initialVble);

    return(
        <div>
            <h2>Name : {vble.name } </h2>
            <button onClick = {() => setState({name: "Aplish"})}>Click</button>
            <button onClick = {() => setState({name : initialVble.name})}>Reset</button>
        </div>
    )
}