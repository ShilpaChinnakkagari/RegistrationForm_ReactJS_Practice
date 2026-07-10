import {useState, useEffect} from "react";

export function UseEffectFunction(){
    const [count, setCount] = useState(0);

    useEffect(()=>{
        document.title = `Count: ${count}`;
        console.log(`Count Updated ${count}`);
    }, [count]);


    return(
        <div>
            <h2>Count : {count} </h2>
            <button onClick = { () => setCount(count+1)}>Increment</button>
        </div>
    )
}