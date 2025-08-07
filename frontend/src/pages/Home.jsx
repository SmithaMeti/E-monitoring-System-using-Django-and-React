import React, { useEffect, useState } from "react";
import NavBar from "./NavBar";
import "../styles/Nav.css";
import Dashboard from "./Dashboard";
import ReportIssue from "./ReportIssue";
import ViewIssues from "./ViewIssues";
import api from "../api";
import { ACCESS_TOKEN } from "../constants";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import housingIssue from "../assets/homeless.jpg";
import educationIssue from "../assets/education.jpeg";
import healthIssue from "../assets/health.jpg";
import povertyIssue from "../assets/poverty.avif";

export default function Home() {
  const [activateTab, setActivateTab] = useState("Home");
  const [socialIssues, setSocialIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const token = localStorage.getItem(ACCESS_TOKEN);
  const decode = jwtDecode(token);

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      const decoded = jwtDecode(token);
      console.log("decoded:", decoded);
      setIsAdmin(decoded.is_staff || false);
    }
  }, [activateTab]);

  const fetchIssues = (e) => {
    setLoading(true);
    const endpoint = isAdmin ? "/api/social/admin/" : "/api/social/";
    api
      .get(endpoint)
      .then((res) => res.data)
      .then((data) => setSocialIssues(data))
      .catch((error) => {
        console.log("Error in while fetching the issues", error);
        alert(error);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (activateTab === "View Issue") fetchIssues();
  }, [activateTab]);

  const deleteIssue = (id) => {
    api
      .delete(`/api/social/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Issue deleted successfully");
        fetchIssues();
      })
      .catch((error) => {
        console.log("Deleting error", error);
        alert("failed to delete the issue");
      });
  };

  const handleStatusUpdate = (id, newStatus) => {
    setSocialIssues((prev) =>
      prev.map((issues) =>
        issues.id === id ? { ...issues, status: newStatus } : issues
      )
    );
  };

  const socialIssuesData = [
    {
      id: 1,
      title: "Housing Inequality",
      description:
        "Millions face homelessness or inadequate living conditions due to rising costs and lack of affordable housing options. This crisis affects urban and rural areas alike, with vulnerable populations being disproportionately impacted.",
      image: housingIssue,
      stats: "Over 150 million people worldwide are homeless",
    },
    {
      id: 2,
      title: "Education Access",
      description:
        "Quality education remains inaccessible for many children, particularly in developing regions and marginalized communities. Barriers include poverty, gender discrimination, and lack of infrastructure.",
      image: educationIssue,
      stats: "258 million children and youth are out of school globally",
    },
    {
      id: 3,
      title: "Healthcare Disparities",
      description:
        "Unequal access to healthcare services creates significant gaps in health outcomes between different socioeconomic groups. Many lack basic medical care due to cost, location, or systemic barriers.",
      image: healthIssue,
      stats:
        "At least half the world lacks access to essential health services",
    },
    {
      id: 4,
      title: "Environmental Justice",
      description:
        "Marginalized communities often bear the brunt of environmental degradation and climate change, while having the fewest resources to adapt. This includes exposure to pollution and vulnerability to natural disasters.",
      image: povertyIssue,
      stats: "Climate change could push 100 million into poverty by 2030",
    },
  ];



  return (
    <>
      <NavBar activateTab={activateTab} setActivateTab={setActivateTab} />
      {activateTab === "Dashboard" && <Dashboard />}
      {activateTab === "Report Issue" && <ReportIssue />}
      {activateTab === "View Issue" && (
        <div>
          {loading ? (
            <h1>Loading...</h1>
          ) : socialIssues.length === 0 ? (
            <>
              {/* <h1>Reported Social Issues</h1> */}
              <div>No Issues found</div>
            </>
          ) : (
            <div className="issue-grid">
              {" "}
              {socialIssues.map((issues) => (
                <ViewIssues
                  key={issues.id}
                  social={issues}
                  onDelete={deleteIssue}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          )}
        </div>
      )}
      {activateTab === "Home" && (
        <div className="home-container">
          <section className="welcome-section">
            <h1>Welcome back!</h1>
            <p>
              {decode.is_staff
                ? "Here's what's happening in your community."
                : "Thank you for helping improve our community through your reports."}
            </p>
          </section>
          <section className="awareness-section">
            <h2>Understanding Social Issues</h2>
            <p className="section-intro">
              Social problems are issues or conditions that negatively impact a
              large number of people within a society. These problems often
              arise from structural inequalities, cultural conflicts, economic
              disparities, or political decisions, and they typically require
              collective action to resolve. They can affect individuals'
              well-being, limit opportunities, and disrupt social harmony.
              Social issues affect communities worldwide. By reporting and
              tracking these problems, we can work together towards solutions.
              Here are some key areas we monitor:
            </p>

            <div className="issues-grid-wrapper">
              <div className="issues-grid">
                {socialIssuesData.map((issue) => (
                  <div key={issue.id} className="issue-card">
                    <div className="issue-image-container">
                      <img src={issue.image} alt={issue.title} />
                    </div>
                    <div className="issue-content">
                      <h3>{issue.title}</h3>
                      <p className="issue-stats">{issue.stats}</p>
                      <p>{issue.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
