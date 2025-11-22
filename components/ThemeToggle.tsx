"use client"
import { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function ThemeToggle() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const isDark = localStorage.getItem('darkMode') === 'true';
        setDarkMode(isDark);
        document.body.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
    }, []);

    const toggleTheme = () => {
        const newDarkMode = !darkMode;
        setDarkMode(newDarkMode);
        localStorage.setItem('darkMode', newDarkMode.toString());
        document.body.setAttribute('data-bs-theme', newDarkMode ? 'dark' : 'light');
    };

    return (
        <Button 
            variant="outline-secondary" 
            onClick={toggleTheme}
            className="rounded-pill"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
            {darkMode ? (
                <><i className="bi bi-sun-fill me-2"></i> Light</>
            ) : (
                <><i className="bi bi-moon-fill me-2"></i> Dark</>
            )}
        </Button>
    );
}