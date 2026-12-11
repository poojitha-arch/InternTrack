
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        total: 0,
        Applied: 0,
        OA: 0,
        Interview: 0,
        Selected: 0,
        Rejected: 0
    });

    const [internships, setInternships] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        company: "",
        role: "",
        stipend: "",
        deadline: "",
        status: "Applied",
        notes: ""
    });

    const fetchDashboard = async () => {
        try {
            const statsResponse = await API.get("/internships/stats");
            const internshipsResponse = await API.get("/internships");

            setStats(statsResponse.data.dashboard);
            setInternships(internshipsResponse.data.internships);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            } else {
                setError("Unable to load dashboard");
            }
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            await API.post("/internships", {
                ...formData,
                stipend: Number(formData.stipend) || 0
            });

            setMessage("Internship added successfully!");

            setFormData({
                company: "",
                role: "",
                stipend: "",
                deadline: "",
                status: "Applied",
                notes: ""
            });

            await fetchDashboard();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add internship"
            );
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>InternTrack</h1>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <h2>Dashboard</h2>
            <p>Track your internship applications in one place.</p>

            {error && <p className="error">{error}</p>}
            {message && <p className="success">{message}</p>}

            <div className="stats-grid">
                {Object.entries(stats).map(([key, value]) => (
                    <div className="stat-card" key={key}>
                        <h3>{key}</h3>
                        <h2>{value}</h2>
                    </div>
                ))}
            </div>

            <h2>Add New Internship</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                />

                <input
                    name="role"
                    placeholder="Job Role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="stipend"
                    placeholder="Stipend"
                    value={formData.stipend}
                    onChange={handleChange}
                    min="0"
                />

                <label>Application Deadline</label>
                <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                />

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Applied">Applied</option>
                    <option value="OA">OA</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <textarea
                    name="notes"
                    placeholder="Notes"
                    value={formData.notes}
                    onChange={handleChange}
                />

                <button type="submit">Add Internship</button>
            </form>

            <h2>My Applications</h2>

            <div className="internship-list">
                {internships.length === 0 ? (
                    <p>No internship applications yet.</p>
                ) : (
                    internships.map((item) => (
                        <div className="internship-card" key={item._id}>
                            <h3>{item.company}</h3>
                            <p>{item.role}</p>
                            <p>Stipend: ₹{item.stipend}</p>
                            <p>Status: {item.status}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Dashboard;
