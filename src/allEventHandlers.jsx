import React, { useState } from "react";

function Events() {

    const [text, setText] = useState("");

    // Click Event
    function clickEvent() {
        alert("Button Clicked");
    }


    // Double Click Event
    function doubleClickEvent() {
        alert("Double Click Detected");
    }


    // Mouse Enter Event
    function mouseEnterEvent() {
        console.log("Mouse Entered Box");
    }


    // Mouse Leave Event
    function mouseLeaveEvent() {
        console.log("Mouse Left Box");
    }


    // Mouse Down Event
    function mouseDownEvent() {
        console.log("Mouse Button Down");
    }


    // Mouse Up Event
    function mouseUpEvent() {
        console.log("Mouse Button Released");
    }


    // Keyboard Down Event
    function keyDownEvent(event) {
        console.log("Key Pressed : " + event.key);
    }


    // Keyboard Up Event
    function keyUpEvent(event) {
        console.log("Key Released : " + event.key);
    }


    // Change Event
    function changeEvent(event) {
        setText(event.target.value);
    }


    // Submit Event
    function submitEvent(event) {
        event.preventDefault();
        alert("Form Submitted : " + text);
    }


    // Focus Event
    function focusEvent() {
        console.log("Input Focused");
    }


    // Blur Event
    function blurEvent() {
        console.log("Input Lost Focus");
    }



    return (
        <div>

            <h1>React Event Handlers Demo</h1>


            <button onClick={clickEvent}>
                Click Me
            </button>


            <br /><br />


            <button onDoubleClick={doubleClickEvent}>
                Double Click Me
            </button>


            <br /><br />


            <div
                style={{
                    width:"250px",
                    height:"100px",
                    border:"2px solid black",
                    padding:"20px"
                }}

                onMouseEnter={mouseEnterEvent}
                onMouseLeave={mouseLeaveEvent}
                onMouseDown={mouseDownEvent}
                onMouseUp={mouseUpEvent}
            >

                Move Mouse / Click Inside Box

            </div>


            <br />


            <input
                type="text"
                placeholder="Type Something"
                onKeyDown={keyDownEvent}
                onKeyUp={keyUpEvent}
                onChange={changeEvent}
                onFocus={focusEvent}
                onBlur={blurEvent}
            />


            <h3>
                Entered Text : {text}
            </h3>


            <br />


            <form onSubmit={submitEvent}>

                <input
                    type="text"
                    placeholder="Enter Name"
                />

                <button type="submit">
                    Submit
                </button>

            </form>


        </div>
    );
}


export default Events;