// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import "./AdminBranchList.css";

// const AdminBranchList = () => {
//   const [branches, setBranches] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("access");

//     // Redirect to login if no access token
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     const fetchBranches = async () => {
//       try {
//         const response = await fetch(
//           "https://bill.shiaamalastore.com/api/api/branch-list/",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           const data = await response.json();
//           setBranches(data);
//         } else if (response.status === 401) {
//           // Token is invalid or expired
//           localStorage.removeItem("access"); // Clear the expired token
//           navigate("/login");
//           return;
//         } else {
//           throw new Error("Failed to fetch branches");
//         }
//       } catch (error) {
//         Swal.fire({
//           title: "Error",
//           text: error.message,
//           icon: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBranches();
//   }, [navigate]);

//   const handleBranchSelect = (branch) => {
//     localStorage.setItem("branch_id", branch.id);
//     navigate("/home");
//   };

//   if (loading) {
//     return (
//       <div className="containerspinner">
//         <div className="spinner-square">
//           <div className="square-1 square"></div>
//           <div className="square-2 square"></div>
//           <div className="square-3 square"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="branch-list-container">
//       <h1 className="branch-list-title">Select Branch</h1>
//       <div className="branch-cards-container">
//         {branches.map((branch) => (
//           <div
//             key={branch.id}
//             className="branch-card"
//             onClick={() => handleBranchSelect(branch)}
//           >
//             <h2 className="branch-name">{branch.name}</h2>
//             <h3 className="branch-name-ta">{branch.name_ta}</h3>
//             <p className="branch-location">{branch.location}</p>
//             <p className="branch-location-ta">{branch.location_ta}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminBranchList;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./AdminBranchList.css";

const AdminBranchList = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");

    // Redirect to login if no access token
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchBranches = async () => {
      try {
        const response = await fetch(
          "https://bill.shiaamalastore.com/api/api/branch-list/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setBranches(data);
        } else if (response.status === 401) {
          // Token is invalid or expired
          localStorage.removeItem("access"); // Clear the expired token
          navigate("/login");
          return;
        } else {
          throw new Error("Failed to fetch branches");
        }
      } catch (error) {
        Swal.fire({
          title: "Error",
          text: error.message,
          icon: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, [navigate]);

  const handleBranchSelect = (branch) => {
    localStorage.setItem("branch_id", branch.id);
    navigate("/home");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading branches...</p>
      </div>
    );
  }

  return (
    <div className="branch-list-container">
      <div className="branch-header">
        <h1 className="branch-list-title">Select Your Branch</h1>
        <p className="branch-list-subtitle">
          Choose a branch to continue to the dashboard
        </p>
      </div>

      <div className="branch-cards-container">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="branch-card"
            onClick={() => handleBranchSelect(branch)}
          >
            <div className="branch-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
              </svg>
            </div>
            <h2 className="branch-name">{branch.name}</h2>
            <h3 className="branch-name-ta">{branch.name_ta}</h3>
            <div className="branch-location-container">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="branch-location">{branch.location}</p>
                <p className="branch-location-ta">{branch.location_ta}</p>
              </div>
            </div>
            <div className="branch-card-hover-effect">
              <span>Select this branch</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBranchList;
