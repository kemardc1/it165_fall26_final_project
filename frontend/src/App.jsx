
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const API = "http://localhost:5000/api";

const statuses = ["Pending", "In Progress", "Completed"];

// Component 1: Header
function Header({ message }) {
    return (
        <header className="mb-4">
            <h1 className="text-primary text-center">
                Maintenance Management System
            </h1>
            <p className="text-center text-muted">
                Equipment Tracking and Maintenance Dashboard
            </p>
            <div className="alert alert-info">
                {message}
            </div>
        </header>
    );
}

// Component 2: Dashboard
function Dashboard({ records }) {
    const stats = [
        {
            title: "Total Records",
            count: records.length,
            color: "primary"
        },
        {
            title: "Pending",
            count: records.filter(
                r => r.status === "Pending"
            ).length,
            color: "warning"
        },
        {
            title: "In Progress",
            count: records.filter(
                r => r.status === "In Progress"
            ).length,
            color: "info"
        },
        {
            title: "Completed",
            count: records.filter(
                r => r.status === "Completed"
            ).length,
            color: "success"
        }
    ];

    return (
        <div className="row g-3 mb-4">
            {stats.map(item => (
                <div className="col-6 col-md-3" key={item.title}>
                    <div className={`card border-${item.color} shadow-sm`}>
                        <div className="card-body text-center">
                            <h2 className={`text-${item.color}`}>
                                {item.count}
                            </h2>
                            <p>{item.title}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// Component 3: Maintenance Form
function MaintenanceForm({ onAdd, busy }) {
    const [equipment, setEquipment] = useState("");
    const [problem, setProblem] = useState("");
    const [status, setStatus] = useState("Pending");

    async function handleSubmit(e) {
        e.preventDefault();

        if (!equipment.trim() || !problem.trim()) {
            return;
        }

        const success = await onAdd({
            equipment: equipment.trim(),
            problem: problem.trim(),
            status
        });

        if (success) {
            setEquipment("");
            setProblem("");
            setStatus("Pending");
        }
    }

    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h3>Add Maintenance Record</h3>

                <form onSubmit={handleSubmit}>
                    <div className="row g-3">

                        <div className="col-md-4">
                            <label className="form-label">
                                Equipment
                            </label>
                            <input
                                className="form-control"
                                placeholder="Conveyor 02"
                                value={equipment}
                                onChange={e => setEquipment(e.target.value)}
                                required
                            />
                        </div>

                        <div className="col-md-5">
                            <label className="form-label">
                                Problem Description
                            </label>
                            <input
                                className="form-control"
                                placeholder="Motor failure"
                                value={problem}
                                onChange={e => setProblem(e.target.value)}
                                required
                            />
                        </div>

                        <div className="col-md-3">
                            <label className="form-label">
                                Status
                            </label>
                            <select
                                className="form-select"
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                            >
                                {statuses.map(s => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </div>

                    </div>

                    <button
                        className="btn btn-primary mt-3"
                        type="submit"
                        disabled={busy}
                    >
                        {busy ? "Saving..." : "Add Record"}
                    </button>
                </form>
            </div>
        </div>
    );
}

// Component 4: Maintenance Records Table
function MaintenanceTable({
    records, onUpdate, onDelete, busy, loading
}) {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h3>Maintenance Records</h3>

                {loading ? (
                    <p>Loading records...</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped align-middle">

                            <thead className="table-dark">
                                <tr>
                                    <th>Equipment</th>
                                    <th>Problem</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {records.map(record => (
                                    <tr key={record.id}>
                                        <td>{record.equipment}</td>
                                        <td>{record.problem}</td>
                                        <td>
                                            <select
                                                className="form-select"
                                                value={record.status}
                                                disabled={busy}
                                                onChange={e =>
                                                    onUpdate(record, e.target.value)
                                                }
                                            >
                                                {statuses.map(s => (
                                                    <option key={s}>{s}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                disabled={busy}
                                                onClick={() => onDelete(record.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {records.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="text-center">
                                            No maintenance records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

// Component 5: External Wikipedia API
function TechnicalResources() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(
            "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=industrial%20maintenance&srlimit=5&format=json&origin=*"
        )
            .then(response => {
                if (!response.ok) {
                    throw new Error("External API unavailable");
                }
                return response.json();
            })
            .then(data => {
                if (!data.query?.search) {
                    throw new Error("No search results");
                }
                setArticles(data.query.search);
            })
            .catch(() => {
                setError("Technical resources are temporarily unavailable.");
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h3>Technical Resources</h3>
                <p className="text-muted">
                    Live maintenance resources from Wikipedia API
                </p>

                {loading && <p>Loading technical resources...</p>}

                {error && (
                    <div className="alert alert-warning">
                        {error}
                    </div>
                )}

                <div className="list-group">
                    {articles.map(article => (
                        <a
                            key={article.pageid}
                            className="list-group-item list-group-item-action"
                            href={`https://en.wikipedia.org/?curid=${article.pageid}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {article.title}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Component 6: Footer
function Footer() {
    return (
        <footer className="text-center text-muted py-4">
            Created by Kemar Chung |
            IT165 Final Project |
            Monroe University
        </footer>
    );
}

// Main Application
function App() {
    const [message, setMessage] = useState("Connecting...");
    const [records, setRecords] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        fetch(`${API}/status`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Connection failed");
                }
                return response.json();
            })
            .then(data => setMessage(
                `Backend connected | Database: ${data.database}`
            ))
            .catch(() => {
                setMessage("Unable to connect to backend.");
            });

        fetch(`${API}/maintenance`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Request failed");
                }
                return response.json();
            })
            .then(data => setRecords(data))
            .catch(() => setError("Unable to load maintenance records."))
            .finally(() => setLoading(false));
    }, []);

    // POST: Add record
    async function addRecord(record) {
        setBusy(true);
        setError("");

        try {
            const response = await fetch(`${API}/maintenance`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(record)
            });

            if (!response.ok) {
                throw new Error("Unable to save record");
            }

            const saved = await response.json();
            setRecords(previous => [saved, ...previous]);
            return true;

        } catch (error) {
            setError(error.message);
            return false;
        } finally {
            setBusy(false);
        }
    }

    // PUT: Update status
    async function updateRecord(record, status) {
        setBusy(true);
        setError("");

        try {
            const response = await fetch(
                `${API}/maintenance/${record.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        equipment: record.equipment,
                        problem: record.problem,
                        status
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Unable to update record");
            }

            const updated = await response.json();

            setRecords(previous =>
                previous.map(item =>
                    item.id === record.id ? updated : item
                )
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    // DELETE: Remove record
    async function deleteRecord(id) {
        if (!window.confirm("Delete this maintenance record?")) {
            return;
        }

        setBusy(true);
        setError("");

        try {
            const response = await fetch(
                `${API}/maintenance/${id}`,
                { method: "DELETE" }
            );

            if (!response.ok) {
                throw new Error("Unable to delete record");
            }

            setRecords(previous =>
                previous.filter(item => item.id !== id)
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="container py-4">

            <Header message={message} />

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <Dashboard records={records} />

            <MaintenanceForm
                onAdd={addRecord}
                busy={busy || loading}
            />

            <MaintenanceTable
                records={records}
                onUpdate={updateRecord}
                onDelete={deleteRecord}
                busy={busy}
                loading={loading}
            />

            <TechnicalResources />

            <Footer />

        </div>
    );
}

export default App;
