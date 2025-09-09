"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SellerHeader() {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);

  const navBtnStyle: React.CSSProperties = {
    background: "transparent",
    border: "none",
    color: "#d1d5db",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    padding: "8px 14px",
    transition: "color 0.2s",
  };

  const dashboardBtnStyle: React.CSSProperties = {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: 8,
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
    transition: "background 0.2s",
  };

  const iconBtnStyle: React.CSSProperties = {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  };

  const dropdownBtnStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "10px 14px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: 15,
    color: "#222",
  };

  return (
    <nav
      style={{
        backgroundColor: "rgba(26, 26, 46, 0.4)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        color: "#d1d5db",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.2rem 2.5rem 0.5rem 2.5rem",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      {/* Left: Logo */}
      <div
        style={{
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 1,
          color: "white",
        }}
      >
        Oction Mart
      </div>

      {/* Center: Navigation */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ position: "relative" }}>
          <button style={navBtnStyle} title="Notifications">
            Notifications
            <span
              style={{
                position: "absolute",
                top: -8,
                right: -16,
                background: "#e53935",
                color: "white",
                borderRadius: "50%",
                fontSize: 13,
                fontWeight: 700,
                width: 20,
                height: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                border: "2px solid #fff",
              }}
            >
              3
            </span>
          </button>
        </div>
        <button style={navBtnStyle} title="My Listings">
          My Listings
        </button>
        <button style={navBtnStyle} title="Analytics">
          Analytics
        </button>
        <button style={navBtnStyle} title="Earnings">
          Earnings
        </button>
      </div>

      {/* Right: Dashboard & Profile */}
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <button
          style={dashboardBtnStyle}
          onClick={() => router.push("/dashboard")}
        >
          Dashboard
        </button>

        <div style={{ position: "relative" }}>
          <button
            style={{
              ...iconBtnStyle,
              padding: 0,
              borderRadius: "50%",
              width: 38,
              height: 38,
              overflow: "hidden",
              background: "#eee",
            }}
            onClick={() => setProfileOpen((v) => !v)}
            title="Profile"
          >
            <span
              style={{
                fontSize: 22,
                display: "inline-block",
                width: 38,
                height: 38,
                borderRadius: "50%",
                lineHeight: "38px",
                textAlign: "center",
                color: "#222",
              }}
            >
              👤
            </span>
          </button>

          {profileOpen && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 45,
                background: "#fff",
                color: "#222",
                borderRadius: 8,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                minWidth: 140,
                zIndex: 100,
                overflow: "hidden",
              }}
            >
              <button
                style={dropdownBtnStyle}
                onClick={() => setProfileOpen(false)}
              >
                View Profile
              </button>
              <div
                style={{ height: 1, background: "#eee", margin: "0.5rem 0" }}
              />
              <Link
                href="/"
                style={dropdownBtnStyle}
                onClick={() => setProfileOpen(false)}
              >
                Logout
              </Link>
              <div
                style={{ height: 1, background: "#eee", margin: "0.5rem" }}
              />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
