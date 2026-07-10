import {useState} from "react";

export function ChangeText(){
    const [text, ChangeText] = useState("Shilpa");
    const temp = text;


    return(
        <div>
            <h2>Initial Text : {text}</h2>
            <button onClick = {() => ChangeText("Hansika")}>Click</button>
            <button onClick = {() => ChangeText(temp)}>Reset</button>
        </div>
    )
}
