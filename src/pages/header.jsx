import { useNavigate } from "react-router-dom";

export default function HeaderTabsList() {
  const navigate = useNavigate();

  // 버튼 공통 스타일 (하얀색 배경, 검은 텍스트)
  const buttonStyle = {
    backgroundColor: "#ffffff", // 버튼 배경 흰색
    color: "#000000",           // 글자 검은색
    border: "1px solid #d1d5db", // 연한 회색 테두리
    outline: "none",
    appearance: "none",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    fontSize: "0.875rem",
    fontWeight: 500,
    cursor: "pointer",
    transition: "background-color 0.2s, transform 0.1s",
  };

  // hover 효과: 살짝 회색 배경으로
  const handleHover = (e) => {
    e.target.style.backgroundColor = "#f3f4f6"; // 연한 회색
    e.target.style.transform = "scale(1.03)";    // 살짝 확대
  };

  const handleLeave = (e) => {
    e.target.style.backgroundColor = "#ffffff"; // 원래 흰색
    e.target.style.transform = "scale(1)";
  };

  return (
    <header
      style={{
        backgroundColor: "#d4f4dd",
        minHeight: "120px",
        padding: "1.5rem 2rem",
        position: "relative",
      }}
    >
      {/* 좌측 로고 */}
      <img
        src="/images_2/로고.png"
        alt="Plant GATA Logo"
        className="h-16 w-auto absolute left-2 top-1/2 -translate-y-1/2"
      />

      {/* 중앙 제목 */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-900 text-center">
        Plant GATA Transcription Factor Database
      </h1>

      {/* 버튼 메뉴 */}
      <div className="mt-6 flex justify-center gap-4">
        <button
          style={buttonStyle}
          onClick={() => navigate("/")}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Home
        </button>

        <button
          style={buttonStyle}
          onClick={() => navigate("/genome")}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Plant GATA TFs
        </button>

        <button
          style={buttonStyle}
          onClick={() => navigate("/known-gata")}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Known GATA TFs
        </button>

        <button
          style={buttonStyle}
          onClick={() => navigate("/contact")}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Contact
        </button>
      </div>
    </header>
  );
}