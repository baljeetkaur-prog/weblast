"use client";

import "./AdminDashboard.css";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaUserCircle, FaSearch, FaSignOutAlt, FaKey, FaChevronRight, FaUserShield, FaEyeSlash, FaEye } from "react-icons/fa";
import Image from "next/image";
import { FaSnowflake } from "react-icons/fa";
import ContactQueries from "../components/ContactQueries";
import Quotations from "../components/Quotations";
import CallbackRequests from "../components/CallbackRequests";
import SeoManager from "../components/SeoManager";
import toast from "react-hot-toast";

export default function Dashboard() {
  const router = useRouter();
  const [dropdown, setDropdown] = useState(false);
  const [dateTime, setDateTime] = useState("");
type TabType =
  | "dashboard"
  | "contacts"
  | "quotations"
  | "callbacks"
  | "password"
  | "seo"

const [activeTab, setActiveTab] = useState<TabType>("dashboard");
const [counts, setCounts] = useState({
  contacts: 0,
  quotations: 0,
  callbacks: 0,
});
const [showPassword, setShowPassword] = useState({
  current: false,
  new: false,
  confirm: false,
});
const togglePassword = (field: "current" | "new" | "confirm") => {
  setShowPassword((prev) => ({
    ...prev,
    [field]: !prev[field],
  }));
};

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateTime(now.toLocaleString());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "GET",
      credentials: "include",
    });

    router.push("/admin/login");
  };
  useEffect(() => {
  const fetchCounts = async () => {
    try {
      const [contactsRes, quotesRes, callbacksRes] = await Promise.all([
        fetch("/api/contact"),
        fetch("/api/quote"),
        fetch("/api/callback"),
      ]);

      const contacts = await contactsRes.json();
      const quotes = await quotesRes.json();
      const callbacks = await callbacksRes.json();

      setCounts({
        contacts: contacts?.data?.length || 0,
        quotations: quotes?.data?.length || 0,
        callbacks: callbacks?.data?.length || 0,
      });
    } catch (err) {
      console.error("Error fetching dashboard counts:", err);
    }
  };

  fetchCounts();
}, []);
const handleUpdatePassword = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.target as HTMLFormElement;

  const current = (form[0] as HTMLInputElement).value;
  const newPass = (form[1] as HTMLInputElement).value;
  const confirm = (form[2] as HTMLInputElement).value;

  if (newPass !== confirm) {
    toast.error("New passwords do not match");
    return;
  }

  try {
    const res = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        currentPassword: current,
        newPassword: newPass,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.error || "Password update failed");
      return;
    }

    toast.success("Password updated successfully");

    form.reset();
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong");
  }
};
  return (
    <div className="admindash-dashboard">

      {/* SIDEBAR */}
   <aside className="admindash-sidebar">

  {/* LOGO */}
  <div className="admindash-logo">
    <Image
      src="/images/final_logo.png"
      alt="Logo"
      width={140}
      height={50}
    />
  </div>

<nav className="admindash-nav">

  <a
    className={activeTab === "dashboard" ? "admindash-active" : ""}
    onClick={() => setActiveTab("dashboard")}
  >
    Dashboard <FaChevronRight />
  </a>

  <a
    className={activeTab === "contacts" ? "admindash-active" : ""}
    onClick={() => setActiveTab("contacts")}
  >
    Contact Queries <FaChevronRight />
  </a>

  <a
    className={activeTab === "quotations" ? "admindash-active" : ""}
    onClick={() => setActiveTab("quotations")}
  >
    Quotations <FaChevronRight />
  </a>

  <a
    className={activeTab === "callbacks" ? "admindash-active" : ""}
    onClick={() => setActiveTab("callbacks")}
  >
    Callback Requests <FaChevronRight />
  </a>
  <a
  className={activeTab === "seo" ? "admindash-active" : ""}
  onClick={() => setActiveTab("seo")}
>
  SEO Settings <FaChevronRight />
</a>

</nav>

</aside>

      {/* MAIN */}
      <div className="admindash-main-wrapper">

        {/* TOP BAR */}
        <div className="admindash-topbar">

      <div className="admindash-search-box">
  <FaSearch className="admindash-search-icon" />
  <input type="text" placeholder="Search..." />
</div>

          <div className="admindash-topbar-right">

            <div className="admindash-avatar" onClick={() => setDropdown(!dropdown)}>
              <FaUserCircle size={26} />
            </div>

       {dropdown && (
  <div className="admindash-dropdown">


 <button onClick={() => setActiveTab("password")}>
  <FaKey />
  Change Password
</button>
  <button onClick={handleLogout}>
      <FaSignOutAlt />
      Logout
    </button>

  </div>
)}

          </div>
        </div>

        {/* HEADER */}
        <div className="admindash-dashboard-header">
          <div>
           <h1 className="admindash-welcome-title">
  <FaUserShield className="admindash-welcome-icon" />
  Welcome Admin
</h1>
            <p>Manage your website activities</p>
          </div>

          <div className="admindash-datetime">
            {dateTime}
          </div>
        </div>

 <div className="admindash-main-content">

  {activeTab === "dashboard" && (
   <div className="admindash-cards">

  <div
    className="admindash-card admindash-blue"
    onClick={() => setActiveTab("contacts")}
  >
    <div>
      <h3>Contact Queries</h3>
     <p>{counts.contacts}</p>
    </div>
    <FaSnowflake className="admindash-card-ice-icon" />
  </div>

  <div
    className="admindash-card admindash-green"
    onClick={() => setActiveTab("quotations")}
  >
    <div>
      <h3>Quotations</h3>
    <p>{counts.quotations}</p>
    </div>
    <FaSnowflake className="admindash-card-ice-icon" />
  </div>

  <div
    className="admindash-card admindash-orange"
    onClick={() => setActiveTab("callbacks")}
  >
    <div>
      <h3>Callback Requests</h3>
  <p>{counts.callbacks}</p>
    </div>
    <FaSnowflake className="admindash-card-ice-icon" />
  </div>

</div>
  )}

  {activeTab === "contacts" && <ContactQueries />}

  {activeTab === "quotations" && <Quotations />}

  {activeTab === "callbacks" && <CallbackRequests />}
   {activeTab === "seo" && <SeoManager />}
  {activeTab === "password" && (
  <div className="admindash-password-wrapper">

<form className="admindash-password-form" onSubmit={handleUpdatePassword}>

   <div className="admindash-password-field">
  <label>Current Password</label>

  <div className="admindash-password-input">
    <input
      type={showPassword.current ? "text" : "password"}
      placeholder="Enter current password"
    />

    <span onClick={() => togglePassword("current")}>
      {showPassword.current ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>
</div>

     <div className="admindash-password-field">
  <label>New Password</label>

  <div className="admindash-password-input">
    <input
      type={showPassword.new ? "text" : "password"}
      placeholder="Enter new password"
    />

    <span onClick={() => togglePassword("new")}>
      {showPassword.new ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>
</div>

 <div className="admindash-password-field">
  <label>Confirm Password</label>

  <div className="admindash-password-input">
    <input
      type={showPassword.confirm ? "text" : "password"}
      placeholder="Confirm new password"
    />

    <span onClick={() => togglePassword("confirm")}>
      {showPassword.confirm ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>
</div>

      <button type="submit">
        Update Password
      </button>

    </form>

  </div>
)}

</div>

      </div>
    </div>
  );
}