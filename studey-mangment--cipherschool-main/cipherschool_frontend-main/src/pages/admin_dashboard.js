import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import "./admin_dashboard.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Verify admin access
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || user.role !== "admin") {
            navigate("/");
            return;
        }

        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/user/users`);
            if (res.ok) {
                const data = await res.json();
                setUsers(data);
            }
        } catch (e) {
            console.error("Failed to fetch users", e);
        }
        setLoading(false);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="admin-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-header">
                    <h3>🛡️ Admin</h3>
                </div>
                <ul className="sidebar-menu">
                    <li className="active"><i className="fa-solid fa-users"></i> Users</li>
                    <li><i className="fa-solid fa-book"></i> Courses (Coming Soon)</li>
                    <li><i className="fa-solid fa-chart-line"></i> Analytics</li>
                    <li onClick={handleLogout} className="logout-btn"><i className="fa-solid fa-sign-out"></i> Logout</li>
                </ul>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <div className="header">
                    <h2>Dashboard</h2>
                    <div className="user-info">
                        <span>Welcome, Admin</span>
                    </div>
                </div>

                <div className="stats-cards">
                    <div className="card-stat">
                        <div className="icon bg-primary-light text-primary">
                            <i className="fa-solid fa-users"></i>
                        </div>
                        <div className="info">
                            <h3>{users.length}</h3>
                            <p>Total Users</p>
                        </div>
                    </div>
                    <div className="card-stat">
                        <div className="icon bg-success-light text-success">
                            <i className="fa-solid fa-certificate"></i>
                        </div>
                        <div className="info">
                            <h3>12</h3>
                            <p>Certificates Issued</p>
                        </div>
                    </div>
                    <div className="card-stat">
                        <div className="icon bg-warning-light text-warning">
                            <i className="fa-solid fa-layer-group"></i>
                        </div>
                        <div className="info">
                            <h3>5</h3>
                            <p>Active Courses</p>
                        </div>
                    </div>
                </div>

                <div className="data-table-section mt-5">
                    <h3>Registered Users</h3>
                    <div className="table-responsive shadow-sm rounded">
                        <table className="table table-hover mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Country</th>
                                    <th>Joined Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center p-4">Loading...</td></tr>
                                ) : users.map((u, i) => (
                                    <tr key={u._id}>
                                        <td>{i + 1}</td>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <img
                                                    src={u.profileImg || "https://via.placeholder.com/30"}
                                                    alt="avatar"
                                                    className="rounded-circle me-2"
                                                    width="30" height="30"
                                                />
                                                {u.fullName}
                                            </div>
                                        </td>
                                        <td>{u.email}</td>
                                        <td>{u.country || "N/A"}</td>
                                        <td>{new Date().toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
