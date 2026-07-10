
export function MouseUpButton(){

    const content = () => {
        alert("Mouse button released");
    };

    return(
        <div>
            <button onMouseUp={content}>
                Press Me
            </button>
        </div>
    );
}