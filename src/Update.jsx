
import axios from "axios";
import { useRef, useState } from "react";
import "./Update.css";

const Update = () => {

    const [res, setRes] = useState({});
    const [msg, setMsg] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const ref1 = useRef(null);
    const ref2 = useRef(null);
    const ref3 = useRef(null);
    const ref4 = useRef(null);
    const ref5 = useRef(null);

    const updateEx = async () => {

        try {

            const id = ref1.current.value;

            if (!id || !ref2.current.value ||
                !ref3.current.value || !ref4.current.value ||
                !ref5.current.value) {

                setMsg("Please fill all product details");
                setStatus("error");
                return;
            }

            setLoading(true);
            setMsg("");

            const response = await axios.put(
                `http://localhost:8000/update/${id}`,
                {
                    pid: Number(ref2.current.value),
                    name: ref3.current.value,
                    price: Number(ref4.current.value),
                    quantity: Number(ref5.current.value)
                }
            );

            setRes(response.data);
            setMsg("Product Updated Successfully!");
            setStatus("success");

            // Clear input fields
            ref1.current.value = "";
            ref2.current.value = "";
            ref3.current.value = "";
            ref4.current.value = "";
            ref5.current.value = "";

        }
        catch (error) {

            setMsg(
                error.response?.data?.detail ||
                "Unable to update product"
            );

            setStatus("error");
            setRes({});

        }
        finally {
            setLoading(false);
        }
    };

    const update_data = () => {
        updateEx();
    };

    return (

        <div className="update-container">

            <div className="update-card">

                <div className="update-icon">
                    ✏️
                </div>

                <h2>Update Product</h2>

                <p className="update-subtitle">
                    Modify existing product details
                </p>

                <label>Database ID</label>
                <input
                    type="number"
                    ref={ref1}
                    placeholder="Enter Database ID"
                />

                <label>Product ID</label>
                <input
                    type="number"
                    ref={ref2}
                    placeholder="Enter Product ID"
                />

                <label>Product Name</label>
                <input
                    type="text"
                    ref={ref3}
                    placeholder="Enter Product Name"
                />

                <label>Product Price</label>
                <input
                    type="number"
                    ref={ref4}
                    placeholder="Enter Product Price"
                />

                <label>Quantity</label>
                <input
                    type="number"
                    ref={ref5}
                    placeholder="Enter Quantity"
                />

                <button
                    onClick={update_data}
                    disabled={loading}
                >
                    {loading ? "Updating..." : "Update Product"}
                </button>

                {msg && (

                    <div className={`update-message ${status}`}>

                        <h3>
                            {status === "success"
                                ? "Success!"
                                : "Error!"}
                        </h3>

                        <p>{msg}</p>

                        {Object.keys(res).length > 0 && (
                            <p>{JSON.stringify(res)}</p>
                        )}

                    </div>

                )}

            </div>

        </div>
    );
};

export default Update;
