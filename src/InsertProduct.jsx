
import axios from "axios";
import { useRef, useState } from "react";
import "./InsertProduct.css";

const InsertProduct = () => {

    const [res, setRes] = useState({});
    const [error, setError] = useState("");

    const ref1 = useRef(null);
    const ref2 = useRef(null);
    const ref3 = useRef(null);
    const ref4 = useRef(null);

    const postEx = async () => {

        try {
            setError("");

            const response = await axios.post(
                "http://localhost:8000/save",
                {
                    pid: Number(ref1.current.value),
                    name: ref2.current.value,
                    price: Number(ref3.current.value),
                    quantity: Number(ref4.current.value)
                }
            );

            setRes(response.data);

            // Clear form fields
            ref1.current.value = "";
            ref2.current.value = "";
            ref3.current.value = "";
            ref4.current.value = "";

        }
        catch (error) {
            setError(error.response?.data?.detail || error.message);
        }
    };

    const post_data = () => {
        postEx();
    };

    return (
        <div className="product-form-container">

            <div className="product-form">

                <h2>Insert New Product</h2>
                <p className="form-subtitle">
                    Enter product details below
                </p>

                <label>Product ID</label>
                <input
                    type="number"
                    placeholder="Enter Product ID"
                    ref={ref1}
                />

                <label>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter Product Name"
                    ref={ref2}
                />

                <label>Product Price</label>
                <input
                    type="number"
                    placeholder="Enter Product Price"
                    ref={ref3}
                />

                <label>Quantity</label>
                <input
                    type="number"
                    placeholder="Enter Quantity"
                    ref={ref4}
                />

                <button onClick={post_data}>
                    Insert Product
                </button>

                {Object.keys(res).length > 0 && (
                    <div className="success-message">
                        <h3>Product Inserted Successfully!</h3>
                        <p>{JSON.stringify(res)}</p>
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

            </div>
        </div>
    );
};

export default InsertProduct;
