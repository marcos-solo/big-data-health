import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    UserPlus,
    Activity,
    ChevronLeft,
    ChevronRight,
    Stethoscope,
    Settings,
    HelpCircle
} from 'lucide-react';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', path: '/big-data', icon: LayoutDashboard },
        { name: 'Patient Records', path: '/patient-records', icon: Users },
        { name: 'Add Patient', path: '/add-patient', icon: UserPlus },
        { name: 'Big Data Diagnosis', path: '/', icon: Activity },
    ];

    return (
        <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                {!isCollapsed && (
                    <div className="sidebar-logo">
                        <Stethoscope className="logo-icon" />
                        <span className="logo-text">Big Data Health</span>
                    </div>
                )}
                <button
                    className="collapse-btn"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={22} />
                            {!isCollapsed && <span>{item.name}</span>}
                            {isActive && !isCollapsed && <div className="active-indicator" />}
                        </Link>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <Link to="/settings" className="nav-item">
                    <Settings size={22} />
                    {!isCollapsed && <span>Settings</span>}
                </Link>
                <Link to="/help" className="nav-item">
                    <HelpCircle size={22} />
                    {!isCollapsed && <span>Help Center</span>}
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
