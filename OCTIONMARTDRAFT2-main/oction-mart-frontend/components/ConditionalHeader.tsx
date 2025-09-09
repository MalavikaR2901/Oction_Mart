"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import BuyerHeader from "./BuyerHeader";
import SellerHeader from "./SellerHeader";
import { useAuth } from "@/context/AuthContext"; // adjust path if needed

export default function ConditionalHeader() {
  const pathname = usePathname();
  const { user } = useAuth(); // assuming user has { user_type: "buyer" | "seller" | "auctioneer" }

  // Paths where NO header should show at all
  const hiddenPaths = ["/explore-auctions2"];

  if (hiddenPaths.includes(pathname)) {
    return null;
  }

  // Show Buyer header if buyer is logged in
  if (pathname === "/buyer-launch" && user?.user_type === "buyer") {
    return <BuyerHeader />;
  }

  // Show Seller header if seller is logged in (applies to both launcher + dashboard)
  if (
    (pathname === "/seller-launcher" || pathname === "/seller-dashboard") &&
    user?.user_type === "seller"
  ) {
    return <SellerHeader />;
  }

  // Fallback: default header
  return <Header />;
}
