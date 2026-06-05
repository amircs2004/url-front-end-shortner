"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { base_url } from "@/app/lib/api";

export default function RedirectPage() {
  const params = useParams();
  const urlId = params.id; // Extracts "cv1jj" safely from the browser tab url
  const [statusMessage, setStatusMessage] = useState("Locating your destination...");

  useEffect(() => {
    if (!urlId) return;

    const fetchAndRedirect = async () => {
      try {
        // 1. Fetch data from your backend API route
        const response = await fetch(`${base_url}/redirect/${urlId}`);
        
        if (!response.ok) {
          throw new Error("Short URL not found in database.");
        }

        // 2. Parse the JSON sent back by your updated controller
        const data = await response.json();
        
        // 3. Look for the longUrl key we just added to the backend response
        if (data && data.longUrl) {
          setStatusMessage("Redirecting you now...");
          
          // 4. Trigger a native browser window redirection to the target site!
          window.location.href = data.longUrl; 
        } else {
          setStatusMessage("Error: Destination link missing in response data.");
        }
      } catch (err) {
        console.error("Redirection error:", err);
        setStatusMessage("Something went wrong or this link doesn't exist!");
      }
    };

    fetchAndRedirect();
  }, [urlId]);

  // Modern loading spinner UI while processing the redirection
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <h1 className="text-xl font-semibold tracking-wide">{statusMessage}</h1>
        <p className="text-xs text-gray-500 font-mono">ID Found: {urlId}</p>
      </div>
    </div>
  );
}