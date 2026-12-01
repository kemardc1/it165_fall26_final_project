
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

    const [message, setMessage] = useState("Connecting...");
    const [records, setRecords] = useState([]);

    useEffect(() => {

        fetch("http://localhost:5000/api/status")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Connection failed");
                }
                return response.json();
            })
            .then(data => setMessage(data.message))
            .catch(() => {
                setMessage("Unable to connect to backend.");
            });

        fetch("http://localhost:5000/api/maintenance")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Request failed");
                }
                return response.json();
            })
            .then(data => setRecords(data))
            .catch(error => console.error(error));

    }, []);

    return (

        <div className="container py-5">

            <h1 className="text-primary mb-4">
                Maintenance Management System
            </h1>

            <div className="alert alert-info">
                {message}
            </div>

            <h2 className="mb-3">
                Maintenance Records
            </h2>

            <div className="table-responsive">

                <table className="table table-bordered table-striped">

                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Equipment</th>
                            <th>Problem</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {records.map(record => (
                            <tr key={record.id}>
                                <td>{record.id}</td>
                                <td>{record.equipment}</td>
                                <td>{record.problem}</td>
                                <td>{record.status}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

            <footer className="mt-5 text-muted">
                Created by Kemar Chung |
                IT165 Final Project
            </footer>

        </div>
    );
}

export default App;
