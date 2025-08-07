import React from "react";
import "../styles/Nav.css";
import { ACCESS_TOKEN } from "../constants";
import { jwtDecode } from "jwt-decode";
import {useNavigate} from 'react-router-dom'

export default function NavBar({ activateTab, setActivateTab }) {
  const token = localStorage.getItem(ACCESS_TOKEN);
  const decode = jwtDecode(token);
  const navigate = useNavigate()
  return (
    <>
      <nav className="navbar">
        <h1 className="navbar-title">Scoial Issues Monitor</h1>
        <div className="nav-links">
          {decode.is_staff === true ? (
            <>
              <button
                className={
                  activateTab === "Home" ? "nav-button activate" : "nav-button"
                }
                onClick={() => setActivateTab("Home")}
              >
                Home
              </button>
              <button
                className={
                  activateTab === "Dashboard"
                    ? "nav-button activate"
                    : "nav-button"
                }
                onClick={() => setActivateTab("Dashboard")}
              >
                Dashboard
              </button>
              <button
                className={
                  activateTab === "View Issue"
                    ? "nav-button activate"
                    : "nav-button"
                }
                onClick={() => setActivateTab("View Issue")}
              >
                View Issue
              </button>
              <button
                className="nav-button"
                onClick={() => navigate("/login")}
              >
                Logout
              </button>
            </>
          ) : (
            <>
            <button
                className={
                  activateTab === "Home" ? "nav-button activate" : "nav-button"
                }
                onClick={() => setActivateTab("Home")}
              >
                Home
              </button>
              <button
                className={
                  activateTab === "Dashboard"
                    ? "nav-button activate"
                    : "nav-button"
                }
                onClick={() => setActivateTab("Dashboard")}
              >
                Dashboard
              </button>
              <button
              className={
                activateTab === "Report Issue"
                  ? "nav-button activate"
                  : "nav-button"
              }
              onClick={() => setActivateTab("Report Issue")}
            >
              Report Issue
            </button>
              <button
                className={
                  activateTab === "View Issue"
                    ? "nav-button activate"
                    : "nav-button"
                }
                onClick={() => setActivateTab("View Issue")}
              >
                View Issue
              </button>
              <button
                className="nav-button"
                onClick={() => navigate("/login")}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
