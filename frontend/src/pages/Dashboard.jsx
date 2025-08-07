import React, { useEffect, useState } from "react";
import { ACCESS_TOKEN } from "../constants";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import api from "../api";
import '../styles/Dashboard.css'
import ReportIssue from "./ReportIssue";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalIssues: 0,
    submitted: 0,
    opened: 0,
    inProgress: 0,
    resolved: 0,
    lowSeverity: 0,
    mediumSeverity: 0,
    highSeverity: 0,
    criticalSeverity: 0,
  });

  console.log(stats.opened);

  const [recentIssues, setRecentIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem(ACCESS_TOKEN);
  const decode = jwtDecode(token);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  // const fetchStats = (e) => {
  //   api
  //     .get("/api/social/")
  //     .then((res) => res.data)
  //     .then((data) => console.log(data));
  // };

  const fetchStats = async () => {
    try {
      const response = await api.get('/api/social/')
      const issues = response.data
      console.log(issues);

      const counts = {
        totalIssues: issues.length,
        submitted: issues.filter((issue) => issue.status === 'Submitted').length,
        opened: issues.filter((issue) => issue.status === 'Opened').length,
        inProgress: issues.filter((issue) => issue.status === 'In-Progress').length,
        resolved: issues.filter((issue) => issue.status === 'Resolved').length,
        lowSeverity: issues.filter((issue) => issue.severity === 'Low').length,
        mediumSeverity: issues.filter((issue) => issue.severity === 'Medium').length,
        highSeverity: issues.filter((issue) => issue.severity === 'High').length,
        criticalSeverity: issues.filter((issue) => issue.severity === 'Critical').length,
      }
      console.log(counts.resolved);
      const sortedIssues = issues.sort((a,b) => new Date(b.created_at) - new Date(a.created_at))
      setStats(counts)
      setRecentIssues(sortedIssues.slice(0,5))
    } catch(error) {
      console.log('Failed to fetch the stats',error);
      alert("error in loading the dashboard")
    } finally {
      setLoading(false)
    }
    


  } 
  const statusData = [
    {name: 'Submitted', value: stats.submitted, color: '#F39C12'},
    {name: 'Opened', value: stats.opened, color: '#E74C3C'},
    {name: 'In-Progress', value: stats.inProgress, color: '#2ECC71'},
    {name: 'Resolved', value: stats.resolved, color: '#9B59B6'},
  ]

  const severityData = [
    {name: 'Low', value: stats.lowSeverity, color: '#2ECC71'},
    {name: 'Medium', value: stats.mediumSeverity, color: '#F1C40F'},
    {name: 'High', value: stats.highSeverity, color: '#E67E22'},
    {name: 'Critical', value: stats.criticalSeverity, color: '#E74C3C'},
  ]

  const categoryData = [
    {name: 'Housing', value: recentIssues.filter(i => i.category === 'Housing').length, color: '#2ECC71'},
    {name: 'Education', value: recentIssues.filter(i => i.category === 'Education').length, color: '#F1C40F'},
    {name: 'Healthcare', value: recentIssues.filter(i => i.category === "Healthcare").length, color: '#F1C40F'},
    {name: 'Others', value: recentIssues.filter(i => i.category === 'Others').length, color: '#E74C3C'},
  ]

  const allIssues = () => {
    <ReportIssue/>
  }

  if(loading) {
    return <div className="loading">Loading.......</div>
  }
  return (
    <>
    <div className="dashboard-container">
      <h1>Social Issues Dashboard</h1>

      <div className="stats-grid">
        <div className="stats-card total">
          <h3>Total Issues</h3>
          <p>{stats.totalIssues}</p>
        </div>
        <div className="stats-card submitted">
          <h3>Submitted</h3>
          <p>{stats.submitted}</p>
        </div>
        <div className="stats-card opened">
          <h3>Opened</h3>
          <p>{stats.opened}</p>
        </div>
        <div className="stats-card inProgress">
          <h3>In Progress</h3>
          <p>{stats.inProgress}</p>
        </div>
        <div className="stats-card resolved">
          <h3>Resolved</h3>
          <p>{stats.resolved}</p>
        </div>
      </div>
      <div className="visualization-row">
        <div className="viz-card">
          <h3>Status Distribution</h3>
          <div className="bar-chart">
            {statusData.map((item) => (
                <div key={item.name} className="char-item">
                  <div className="chart-label">{item.name}</div>
                  <div className="chart-bar-container">
                    <div className="chart-bar" style={{width: `${(item.value / stats.totalIssues) * 100}%`, backgroundColor: item.color}}><span className="chart-value">
                      {item.value}</span></div>
                  </div>
                </div>
              ))}
          </div>
        </div>
        <div className="viz-card">
          <h3>severity Levels</h3>
          <div className="dotted-list">
            {
              severityData.map((item) => (
                <div key={item.name} className="dotted-item">
                  <span className="dotted-color" style={{backgroundColor: item.color}}></span>
                  <span className="dotted-label">{item.name}</span>
                  <span className="dotted-value">{item.value}</span>
                </div>
              ))
            }
          </div>
        </div>
        <div className="viz-card">
          <h3>Categories</h3>
          <div className="percentage-chart">
            {
              categoryData.map((item) => (
                <div className="percentage-item" key={item.name} style={{width: `${(item.value/recentIssues.length) * 100}%`, backgroundColor: '#3498db'}}>
                  <span className="percentage-label">{item.name}</span>
                </div>
              ))
            }
          </div>
          <div className="percentage-legend">
            {categoryData.map((item) => (
              <div key={item.name} className="item-legend">
                <span className="legend-color" style={{backgroundColor: '#3498db'}}></span>
                <span>{item.name}:{item.value}</span>
              </div>
            ))} 
          </div>
        </div>
      </div>
      {
        decode.is_staff === true && (
        <div className="table-row" onClick={allIssues}>
        <div className="recent-issues">
          <h3>Recent Issues</h3>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Severity</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {
                recentIssues.map(issue => (
                  <tr key={issue.id} onClick={() => navigate(`/issue/${issue.id}`)}>
                    <td>{issue.title}</td>
                    <td><span className={`status-badge ${issue.status.toLowerCase()}`}>{issue.status}</span></td>
                    <td><span className={`severity-tag ${issue.severity.toLowerCase()}`}>{issue.severity}</span></td>
                    <td>{issue.category}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
        )
      }
    </div>
    </>
  )
}
