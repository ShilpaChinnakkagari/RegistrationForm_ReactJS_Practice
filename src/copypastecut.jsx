export function Copy(){
    return(
        <div>
            <input type="text" placeholder="Enter" 
            onCopy = {() => { alert("Copied")}}/>
        </div>
    );
}