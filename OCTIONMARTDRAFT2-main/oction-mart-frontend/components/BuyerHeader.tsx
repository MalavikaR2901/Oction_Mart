"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const BuyerHeader = () => {
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  const dashboardBtnStyle: React.CSSProperties = {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
  };

  const iconBtnStyle: React.CSSProperties = {
    border: "none",
    cursor: "pointer",
    background: "transparent",
  };

  const dropdownBtnStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "0.6rem 1rem",
    textAlign: "left",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "0.95rem",
    color: "#222",
  };

  return (
    <header
      style={{
        backgroundColor: "rgba(26,26,46,0.95)",
        color: "white",
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Left: Brand */}
      <Link
        href="/buyer-launch"
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: "white",
          textDecoration: "none",
        }}
      >
        Oction Mart
      </Link>

      {/* Middle: Nav */}
      <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        <Link href="/explore-auctions" style={{ textDecoration: "none", color: "#d1d5db" }}>
          Browse Auctions
        </Link>
        <Link href="/buyer-bids" style={{ textDecoration: "none", color: "#d1d5db" }}>
          My Bids
        </Link>
        <Link href="/buyer-wishlist" style={{ textDecoration: "none", color: "#d1d5db" }}>
          Wishlist
        </Link>
      </nav>

      {/* Right: Dashboard + Profile */}
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Link href="/buyer-dashboard">
          <button style={dashboardBtnStyle}>Dashboard</button>
        </Link>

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
                minWidth: 150,
                zIndex: 100,
                overflow: "hidden",
              }}
            >
              <button
                style={dropdownBtnStyle}
                onClick={() => {
                  setProfileOpen(false);
                  // navigate to profile page
                }}
              >
                View Profile
              </button>

              <div style={{ height: 1, background: "#eee" }} />

              <button
                style={{ ...dropdownBtnStyle, color: "red" }}
                onClick={() => {
                  logout();
                  setProfileOpen(false);
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default BuyerHeader;
