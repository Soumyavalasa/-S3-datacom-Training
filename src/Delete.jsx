
import axios from "axios";
import { useRef, useState } from "react";
import "./Delete.css";

const Delete = () => {

    const [num, setNum] = useState("");
    const [msg, setMsg] = useState("");
    const [status, setStatus] = useState("");

    const ref1 = useRef(null);

    const deleteData = async () => {

        try {

            const id = ref1.current.value;

            if (!id) {
                setMsg("Please enter Employee ID");
                setStatus("error");
                return;
            }

            const res = await axios.delete(
                `http://localhost:8000/delete/${id}`
            );

            setNum(res.status);
            setMsg(res.data.message || JSON.stringify(res.data));
            setStatus("success");

            ref1.current.value = "";

        }
        catch (error) {

            if (error.response) {

                setMsg(
                    `Error ${error.response.status}: ${
                        JSON.stringify(error.response.data)
                    }`
                );

            } else {

                setMsg("Server is not responding");

            }

            setStatus("error");
            setNum("");

        }
    };

    return (
        <div className="delete-container">

            <div className="delete-card">

                <div className="delete-icon">
                    🗑️
                </div>

                <h2>Delete Employee</h2>

                <p className="delete-subtitle">
                    Remove employee record from database
                </p>

                <label>Employee ID</label>

                <input
                    type="number"
                    ref={ref1}
                    placeholder="Enter Employee ID"
                />

                <button onClick={deleteData}>
                    Delete Record
                </button>

                {msg && (
                    <div className={`delete-message ${status}`}>
                        <h3>
                            {status === "success"
                                ? "Success!"
                                : "Error!"}
                        </h3>

                        <p>{msg}</p>

                        {num && <p>Status Code: {num}</p>}
                    </div>
                )}

            </div>

        </div>
    );
};

export default Delete;
