
import { useEffect, useState } from "react";
import axios from "axios";
import "./GetProduct.css";

const GetProduct = () => {

    const [arr, setArr] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getData = async () => {

        try {
            setLoading(true);
            setError("");

            const res = await axios.get(
                "http://localhost:8000/getAll"
            );

            setArr(res.data);

        }
        catch (error) {

            setError(
                error.response?.data?.detail ||
                "Unable to fetch product details"
            );

        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    return (
        <div className="getall-container">

            <div className="getall-card">

                <h2>📦 All Products</h2>

                <p className="getall-subtitle">
                    View all product invoice details
                </p>

                <div className="product-count">
                    Total Products: <span>{arr.length}</span>
                </div>

                {loading && (
                    <h3 className="loading-message">
                        Loading Products...
                    </h3>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {!loading && !error && (

                    <div className="table-container">

                        <table className="product-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>NAME</th>
                                    <th>PRICE</th>
                                    <th>QUANTITY</th>
                                    <th>TOTAL</th>
                                    <th>DISCOUNT</th>
                                    <th>GST</th>
                                    <th>FINAL BILL</th>
                                </tr>
                            </thead>

                            <tbody>

                                {arr.length > 0 ? (

                                    arr.map((element, index) => (

                                        <tr key={element.id ?? index}>

                                            <td>{element.id}</td>
                                            <td>{element.name}</td>
                                            <td>₹{element.price}</td>
                                            <td>{element.quantity}</td>
                                            <td>₹{element.total}</td>
                                            <td>₹{element.discount}</td>
                                            <td>₹{element.gst}</td>

                                            <td className="final-amount">
                                                ₹{element.final_bill}
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="8">
                                            No Products Available
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

                <button
                    className="refresh-button"
                    onClick={getData}
                    disabled={loading}
                >
                    🔄 Refresh Products
                </button>

            </div>

        </div>
    );
};

export default GetProduct;
