import React, { useEffect, useState } from "react";
import "../styles/ReportForm.css";
import api from "../api";
import { ACCESS_TOKEN } from "../constants";

export default function ReportIssue() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Housing",
    location: "",
    severity: "Low",
    image: null
  });

  const [social, setSocial] = useState([]);
  const [loading, setLoading] = useState([]);

  useEffect(() => {
    console.log("Current Token", localStorage.getItem(ACCESS_TOKEN));
    getSocial();
  }, []);

  const getSocial = () => {
    setLoading(true);
    api
      .get("/api/social/")
      .then((res) => res.data)
      .then((data) => {
        setSocial(data);
        console.log(data);
      })
      .catch((error) => {
        console.log("error in fetching the social issues", error);
        alert("failed to fetch the issues", error);
      })
      .finally(() => setLoading(false));
  };

  const createSocial = (e) => {
    e.preventDefault();
    setLoading(true);
    const formDataObj = new FormData()
    formDataObj.append("title",formData.title)
    formDataObj.append("description",formData.description)
    formDataObj.append("category",formData.category)
    formDataObj.append("location",formData.location)
    formDataObj.append("severity",formData.severity)
    if(formData.image) {
      formDataObj.append('image',formData.image)
    }
    api
      .post("/api/social/", formDataObj, {
        headers: {
          'Content-Type' : 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem(ACCESS_TOKEN)}`
        }
      })
      .then((res) => {
        if (res.status === 201) alert("Issue report is created Successfully");
        console.log(res.data);
        setFormData({
          title: "",
          description: "",
          category: "Housing",
          location: "",
          severity: "Low",
          image: null,
        });
        getSocial();
      })
      .catch((error) => {
        console.log("submission error", error);
        console.error("response data", error.response?.data)
        alert("failed to submit the form", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };


  const handleFileChange = (e) => {
    setFormData({
      ...formData, image:e.target.files[0]
    })
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <div className="report-form-wrapper">
        <div className="report-form">
          <h2>Report a Social Issue</h2>
          <form onSubmit={createSocial} encType="multipart/form-data">
            <div className="form-group">
              <label htmlFor="title">Title:</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                required
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Description:</label>
              <textarea
                name="description"
                value={formData.description}
                required
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="category">Category:</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Housing">Housing</option>
                <option value="Education">Education</option>
                <option value="Healthcare">HealthCare</option>
                <option value="Others">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="location">Location:</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                required
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="severity">Severity:</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="image">Upload Image:</label>
              <input type="file" name="image" accept="image/*" onChange={handleFileChange} />  {/* key={formData.image ? formData.image.name : 'file-input'} */}
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
}

// import React, { useEffect, useState } from "react";
// import "../styles/ReportForm.css";
// import api from "../api";
// import { ACCESS_TOKEN } from "../constants";

// export default function ReportIssue() {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     category: "HOUS", // Set a valid default value
//     location: "",
//     severity: "LOW", // Set a valid default value
//   });

//   const [social, setSocial] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     getSocial();
//   }, []);

//   const getSocial = () => {
//     setLoading(true);
//     api
//       .get("/api/social/")
//       .then((res) => {
//         setSocial(res.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching social issues:", error);
//         alert("Failed to load issues. Please try again.");
//       })
//       .finally(() => setLoading(false));
//   };

//   const deleteSocial = (id) => {
//     if (!window.confirm("Are you sure you want to delete this issue?")) return;

//     api
//       .delete(`/api/social/delete/${id}/`)
//       .then((res) => {
//         if (res.status === 204) {
//           alert("Issue deleted successfully");
//           getSocial();
//         }
//       })
//       .catch((error) => {
//         console.error("Delete error:", error);
//         alert("Failed to delete issue");
//       });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     api
//       .post("/api/social/", formData)
//       .then((res) => {
//         if (res.status === 201) {
//           alert("Issue reported successfully!");
//           console.log(res.data);
//           setFormData({
//             title: "",
//             description: "",
//             category: "HOUS",
//             location: "",
//             severity: "LOW",
//           });
//           getSocial();
//         }
//       })
//       .catch((error) => {
//         console.error("Submission error:", error.response?.data || error);
//         alert(error.response?.data?.detail || "Failed to submit issue");
//       })
//       .finally(() => setLoading(false));
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   return (
//     <div className="report-form-wrapper">
//       <div className="report-form">
//         <h2>Report a Social Issue</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="title">Title:</label>
//             <input
//               type="text"
//               name="title"
//               value={formData.title}
//               required
//               onChange={handleChange}
//             />
//           </div>
//           <div className="form-group">
//             <label htmlFor="description">Description:</label>
//             <textarea
//               name="description"
//               value={formData.description}
//               required
//               onChange={handleChange}
//             />
//           </div>
//           <div className="form-group">
//             <label htmlFor="category">Category:</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               required
//             >
//               <option value="Housing">Housing</option>
//               <option value="Education">Education</option>
//               <option value="HealthCare">HealthCare</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label htmlFor="location">Location:</label>
//             <input
//               type="text"
//               name="location"
//               value={formData.location}
//               required
//               onChange={handleChange}
//             />
//           </div>
//           <div className="form-group">
//             <label htmlFor="severity">Severity:</label>
//             <select
//               name="severity"
//               value={formData.severity}
//               onChange={handleChange}
//               required
//             >
//               <option value="Low">Low</option>
//               <option value="Medium">Medium</option>
//               <option value="High">High</option>
//               <option value="Critical">Critical</option>
//             </select>
//           </div>
//           <button type="submit" disabled={loading}>
//             {loading ? "Submitting..." : "Submit"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
