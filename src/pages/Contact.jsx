// src/pages/Contact.jsx
import React from "react";
import { useNavigate } from "react-router-dom"; 
import Header from "./header";  
import Footer from "./Footer";  

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Header />

      {/* 콘텐츠 영역 */}
      <main className="flex-1 p-6 max-w-3xl mx-auto space-y-4">
        <h4><i>Home &gt; Contact</i></h4>
        <h1 style={{ color: "#000000" }} className="text-3xl font-bold mb-4">
          <i>Contact</i>
        </h1>

        <p style={{ color: "#000000" }} className="mb-4">
          If you have any questions or suggestions, please feel free to contact me:
        </p>

        <ul style={{ color: "#000000" }} className="list-none space-y-2 mb-6">
          <li>
            <strong>E-mail:</strong>{" "}
            <a
              href="mailto:aksrl08940@daum.net"
              style={{ color: "#000000", textDecoration: "underline" }}
            >
              aksrl08940@daum.net
            </a>
          </li>
          <li>
            <strong>Address:</strong> Independent Researcher, Seoul, Republic of Korea
          </li>
        </ul>

        {/* Footer 바로 위 Back 버튼 */}
        <div className="mt-4">
          <button
            onClick={() => navigate("/")}
            style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
            className="px-6 py-2 rounded-md"
            aria-label="Back to Home"
          >
            BACK
          </button>
        </div>
      </main>

      {/* Footer 항상 화면 최하단 */}
      <Footer />
    </div>
  );
}