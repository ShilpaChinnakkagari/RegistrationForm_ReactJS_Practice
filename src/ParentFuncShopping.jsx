function Product(props){
    return(
        <div
            style={{
                border: "2px solid black",
                borderRadius: "10px",
                padding: "15px",
                margin: "15px",
                width: "100px"
            }}
        >
            <h2>{props.name}</h2>

            <p>
                <strong>Brand: </strong>
                {props.brand}
            </p>

            <p>
                <strong>Price: </strong>
                {props.price}
            </p>

            <p>
                <strong>Rating: </strong>
                {props.rating}
            </p>

            <button>
                {props.button}
            </button>

        </div>
    );
}

export default Product;