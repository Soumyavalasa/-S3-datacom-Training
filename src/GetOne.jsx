
import { useState, useRef } from "react";
import axios from "axios";
import "./GetOne.css";

const GetOne = () => {

    const [obj, setObj] = useState({});
    const [msg, setMsg] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const ref1 = useRef(null);

    const getData = async () => {

        try {

            const id = ref1.current.value;

            if (!id) {
                setMsg("Please enter Product ID");
                setStatus("error");
                setObj({});
                return;
            }

            setLoading(true);
            setMsg("");

            const res = await axios.get(
                `http://localhost:8000/getOne/${id}`
            );

            setObj(res.data);
            setStatus("success");
            setMsg("Product details retrieved successfully");

        }
        catch (error) {

            setObj({});
            setStatus("error");

            setMsg(
                error.response?.data?.detail || "Product Not Found"
            );

        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="getone-container">

            <div className="getone-card">

                <h2>🔍 Get One Product</h2>

                <p className="getone-subtitle">
                    Search and view individual product invoice details
                </p>

                <div className="search-box">

                    <input
                        type="number"
                        ref={ref1}
                        placeholder="Enter Product ID"
                    />

                    <button onClick={getData} disabled={loading}>
                        {loading ? "Searching..." : "Get Product"}
                    </button>

                </div>

                {msg && (
                    <div className={`getone-message ${status}`}>
                        {msg}
                    </div>
                )}

                {obj.id && (

                    <div className="invoice-section">

                        <h3>Product Invoice Details</h3>

                        <table className="invoice-table">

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
                                <tr>
                                    <td>{obj.id}</td>
                                    <td>{obj.name}</td>
                                    <td>₹{obj.price}</td>
                                    <td>{obj.quantity}</td>
                                    <td>₹{obj.total}</td>
                                    <td>₹{obj.discount}</td>
                                    <td>₹{obj.gst}</td>
                                    <td className="final-bill">
                                        ₹{obj.final_bill}
                                    </td>
                                </tr>
                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
};

export default GetOne;
