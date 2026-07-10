function Child(props){
    return(
        <div>
            <h1>Name: {props.name}</h1>
            <h1>Place: {props.place}</h1>
        </div>
    );
}

function Parent(){
    return(
        <Child name="Tom" place="Mpl" />
    );
}

export  {Parent};