import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Userlist.css";

const Userlist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const translations = {
    en: {
      title: "User List",
      addButton: "Add New User",
      username: "Username",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone",
      role: "Role",
      branch: "Branch",
      status: "Status",
      actions: "Actions",
      active: "Active",
      inactive: "Inactive",
      edit: "Edit",
      delete: "Delete",
      noData: "No users found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "User has been deleted.",
      error: "Error",
    },
    ta: {
      title: "பயனர் பட்டியல்",
      addButton: "புதிய பயனரைச் சேர்க்கவும்",
      username: "பயனர்பெயர்",
      firstName: "முதல் பெயர்",
      lastName: "கடைசி பெயர்",
      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி",
      role: "பங்கு",
      branch: "கிளை",
      status: "நிலை",
      actions: "செயல்கள்",
      active: "செயலில்",
      inactive: "செயலற்ற",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "பயனர்கள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "பயனர் நீக்கப்பட்டது.",
      error: "பிழை",
    },
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobileView(mobile);
      if (mobile) setIsCollapsed(false);
      else setIsMobileSidebarVisible(false);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  useEffect(() => {
    const fetchUsers = async () => {
      const branchId = localStorage.getItem("branch_id") || "";
      try {
        const token = localStorage.getItem("access");
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/user-list/${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        } else {
          throw new Error("Failed to fetch users");
        }
      } catch (error) {
        Swal.fire({
          title: translations[language].error,
          text: error.message,
          icon: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [language]);

  // const handleEdit = (userId) => {
  //   const branchId = localStorage.getItem("branch_id") || "";
  //   navigate(`/useredit/${userId}/${branchId}`);
  // };
  const handleEdit = (userId) => {
    console.log("Editing User ID:", userId); // 🔍 Debug
    const branchId = localStorage.getItem("branch_id") || "";
    console.log("Branch ID:", branchId); // 🔍 Debug
    navigate(`/useredit/${userId}/${branchId}`);
  };

  const handleDelete = async (userId) => {
    try {
      const result = await Swal.fire({
        title: translations[language].deleteConfirm,
        text: translations[language].deleteConfirmText,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: translations[language].delete,
      });

      if (result.isConfirmed) {
        const token = localStorage.getItem("access");
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/register/delete/${userId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setUsers(users.filter((user) => user.id !== userId));
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          throw new Error("Failed to delete user");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  const getRoleName = (role) => {
    const roleNames = {
      en: {
        admin: "Admin",
        salesperson: "Salesperson",
        manager: "Manager",
      },
      ta: {
        admin: "நிர்வாகி",
        salesperson: "விற்பனையாளர்",
        manager: "மேலாளர்",
      },
    };
    return roleNames[language][role] || role;
  };

  return (
    <div className="admin-container">
      <Header
        isCollapsed={isCollapsed}
        setIsCollapsed={toggleSidebar}
        isMobile={isMobileView}
        isMobileSidebarVisible={isMobileSidebarVisible}
      />

      <Sidenav
        isCollapsed={!isMobileView && isCollapsed}
        isMobileVisible={isMobileSidebarVisible}
        closeMobileSidebar={closeMobileSidebar}
      />

      <main
        className={`admin-main ${
          !isMobileView && isCollapsed ? "collapsed" : ""
        }`}
      >
        <div className="user-list-container">
          <div className="user-header">
            <h1>{translations[language].title}</h1>
            <button
              className="add-user-btn"
              onClick={() => navigate("/register")}
            >
              {translations[language].addButton}
            </button>
          </div>

          {loading ? (
            <div className="containerspinner">
              <div className="spinner-square">
                <div className="square-1 square"></div>
                <div className="square-2 square"></div>
                <div className="square-3 square"></div>
              </div>
            </div>
          ) : (
            <div className="user-table-container">
              <table className="user-table">
                <thead>
                  <tr>
                    <th>{translations[language].username}</th>
                    <th>{translations[language].firstName}</th>
                    <th>{translations[language].lastName}</th>
                    <th>{translations[language].email}</th>
                    <th>{translations[language].phone}</th>
                    <th>{translations[language].role}</th>
                    <th>{translations[language].branch}</th>
                    <th>{translations[language].status}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length > 0 ? (
                    users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.username}</td>
                        <td>{user.first_name}</td>
                        <td>{user.last_name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td>{getRoleName(user.role)}</td>
                        <td>{user.branch || "All Branches"}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              user.is_active ? "active" : "inactive"
                            }`}
                          >
                            {user.is_active
                              ? translations[language].active
                              : translations[language].inactive}
                          </span>
                        </td>
                        <td className="actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(user.id)}
                          >
                            {translations[language].edit}
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(user.id)}
                          >
                            {translations[language].delete}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="no-data">
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Userlist;
