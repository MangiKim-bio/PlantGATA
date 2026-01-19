// src/pages/Contact.jsx
import React from "react";
import { useNavigate } from "react-router-dom"; 
import Header from "./header";  
import Footer from "./Footer";  

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div
      className="max-w-3xl mx-auto p-6 flex flex-col min-h-screen"
      style={{ backgroundColor: "#ffffff", color: "#000000" }} // 배경 흰색, 글자 검정 고정
    >
      <Header />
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
            style={{ color: "#000000", textDecoration: "underline" }} // 링크 색상 고정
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
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }} // 버튼 색상 고정
          className="px-6 py-2 rounded-md"
          aria-label="Back to Home"
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
