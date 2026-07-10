import { useState } from "react";

function Com() {
    const [cartCount, setCartCount] = useState(0);

    function addToCart() {
        setCartCount(cartCount + 1);
    }

    function checkout() {
        alert(`Checkout completed for ${cartCount} items`);
    }

    return (
        <div>
            <h2>Shopping Cart</h2>

            <h3>Cart Count: {cartCount}</h3>

            <div>
                <h4>Product</h4>
                <button onClick={addToCart}>
                    Add To Cart
                </button>
            </div>

            <div>
                <h4>Cart</h4>
                <p>Total Items: {cartCount}</p>
            </div>

            <div>
                <h4>Checkout</h4>
                <button onClick={checkout}>
                    Checkout
                </button>
            </div>
        </div>
    );
}

export default Com;