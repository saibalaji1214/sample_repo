import React, { useState } from "react";
import "./assignments_page.css";

function AssignmentsPage() {
    const [activeTab, setActiveTab] = useState("daily");

    const assignments = {
        daily: [
            {
                id: 1,
                title: "JS Algorithms Challenge",
                description: "Solve 3 array manipulation problems to boost your logic.",
                deadline: "Today, 11:59 PM",
                status: "new",
                xp: 50,
                progress: 0,
                icon: "⚡"
            },
            {
                id: 2,
                title: "React Component Fix",
                description: "Debug the broken counter component given in the sandbox.",
                deadline: "Today, 11:59 PM",
                status: "pending",
                xp: 30,
                progress: 40,
                icon: "🐛"
            },
            {
                id: 3,
                title: "CSS Flexbox Drill",
                description: "Recreate the layout shown in the image using Flexbox.",
                deadline: "Today, 11:59 PM",
                status: "completed",
                xp: 40,
                progress: 100,
                icon: "🎨"
            }
        ],
        weekly: [
            {
                id: 4,
                title: "Build a Weather App",
                description: "Create a fully functional weather app using OpenWeather API.",
                deadline: "Sunday, 11:59 PM",
                status: "pending",
                xp: 200,
                progress: 25,
                icon: "☁️"
            },
            {
                id: 5,
                title: "Node.js API Endpoint",
                description: "Design a RESTful API for a library management system.",
                deadline: "Sunday, 11:59 PM",
                status: "new",
                xp: 150,
                progress: 0,
                icon: "🔙"
            }
        ],
        test: [
            {
                id: 6,
                title: "Full Stack Weekend War",
                description: "3-hour timed test covering MERN stack basics.",
                deadline: "Saturday Only",
                status: "locked",
                xp: 500,
                progress: 0,
                icon: "⚔️"
            },
            {
                id: 7,
                title: "DSA Mock Interview",
                description: "Live coding session simulation with specific constraints.",
                deadline: "Sunday Only",
                status: "new",
                xp: 300,
                progress: 0,
                icon: "🎙️"
            }
        ]
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'new': return 'status-new';
            case 'completed': return 'status-completed';
            default: return 'status-pending';
        }
    };

    return (
        <div className="assignments-container">
            <div className="assignments-header">
                <h1>Assignments & Tests</h1>
                <p>Sharpen your skills with daily tasks and weekly challenges.</p>
            </div>

            <div className="assignments-tabs">
                <button
                    className={`tab-btn ${activeTab === 'daily' ? 'active' : ''}`}
                    onClick={() => setActiveTab('daily')}
                >
                    Daily Tasks
                </button>
                <button
                    className={`tab-btn ${activeTab === 'weekly' ? 'active' : ''}`}
                    onClick={() => setActiveTab('weekly')}
                >
                    Weekly Projects
                </button>
                <button
                    className={`tab-btn ${activeTab === 'test' ? 'active' : ''}`}
                    onClick={() => setActiveTab('test')}
                >
                    Weekend Tests
                </button>
            </div>

            <div className="assignments-grid">
                {assignments[activeTab].map((item) => (
                    <div key={item.id} className="assignment-card">
                        <div className={`card-banner ${activeTab}`}>
                            <div className="assignment-icon">{item.icon}</div>
                            <span className={`card-status ${getStatusClass(item.status)}`}>
                                {item.status}
                            </span>
                        </div>
                        <div className="card-content">
                            <h3>{item.title}</h3>
                            <span className="deadline">⏰ {item.deadline}</span>
                            <p>{item.description}</p>

                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${item.progress}%`, background: item.progress === 100 ? '#00b894' : '#0984e3' }}
                                ></div>
                            </div>

                            <div className="card-footer">
                                <span className="xp-badge">⭐ {item.xp} XP</span>
                                <button className="start-btn">
                                    {item.status === 'completed' ? 'Review' : 'Start Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AssignmentsPage;
