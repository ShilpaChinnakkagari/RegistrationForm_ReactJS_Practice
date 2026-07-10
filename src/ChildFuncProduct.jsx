import Product from "./ParentFuncShopping";

function Shopping(){
    return(
        <div>
            <h1>Online Shopping Store</h1>

            <Product 
                name="Laptop"
                brand="Dell"
                price="50000"
                rating="4.5"
                button="Add to Cart"
            />

        </div>
    );
}

export default Shopping;