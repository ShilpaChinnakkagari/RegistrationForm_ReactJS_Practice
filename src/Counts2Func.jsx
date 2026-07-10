import { useState, useEffect } from "react";

export function Count2(){

    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(1);

    useEffect(() => {
        document.title = `Count1: ${count1}, Count2: ${count2}`;

        console.log(`Count1 Updated: ${count1}`);
        console.log(`Count2 Updated: ${count2}`);

    }, [count1, count2]);


    return(
        <div>

            <h2>Count 1 : {count1}</h2>
            <button onClick={() => setCount1(count1 + 1)}>
                Increment
            </button>


            <h2>Count 2 : {count2}</h2>
            <button onClick={() => setCount2(count2 + 1)}>
                Increment
            </button>

        </div>
    );
}