import { useState } from "react";

export function ChangeColorr(){

    const initialColor = "white";   // storing color in variable

    const [color, setColor] = useState(initialColor);

    return(
        <div>
            <div
                style={{
                    backgroundColor: color,
                    width: "300px",
                    height: "200px",
                    border: "2px solid black"
                }}
                onDoubleClick={() => setColor(initialColor)}
            >
                <h2>Content</h2>
            </div>

            <button onClick={() => setColor("violet")}>
                Click
            </button>

        </div>
    );
}
