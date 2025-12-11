import React, { useState, useEffect } from "react";
import logo from "../assets/images/logoxin.png";
import "./bus-station.css";

import Logo1 from "../assets/images/BX-GIA-LAM-6-1.jpg.png";
import Logo2 from "../assets/images/1.1.png";
import Logo3 from "../assets/images/BX-CAN-THO-MOI-1.jpg.png";
import Logo4 from "../assets/images/BX-TP-VUNG-TAU-1.jpg.png";
import { NavLink } from "react-router-dom";
// import Logo5 from "../assets/images/BX-GIA-LAM-6-1.jpg.png";
// import Logo6 from "../assets/images/BX-GIA-LAM-6-1.jpg.png";
// import Logo7 from "../assets/images/BX-GIA-LAM-6-1.jpg.png";
// import Logo8 from "../assets/images/BX-GIA-LAM-6-1.jpg.png";



interface BusStation {
  title: string;
  image: string;
  description: string;
}

const originalBusStations: BusStation[] = [
  {
    title: "Bến xe Gia Lâm",
    image: Logo1,
    description:
      "Hà Nội có nghĩa là được bao quanh bởi các con sông, tên gọi này phản ánh vị trí...",
  },
  {
    title: "Bến xe khách Quảng Bình",
    image: Logo2,
    description:
      "Đây là tỉnh thuộc vùng Duyên Hải Bắc Trung Bộ, được nhiều người biết đến qua...",
  },
  {
    title: "Bến xe Cần Thơ",
    image: Logo3,
    description:
      "Cần Thơ đang ngày càng phát triển và thay đổi về mọi mặt, theo đó ngành du lịch...",
  },
  {
    title: "Bến xe Vũng Tàu",
    image: Logo4,
    description:
      "Vũng Tàu là thành phố thuộc tỉnh Bà Rịa - Vũng Tàu, nằm ở vùng Đông Nam Bộ với...",
  },
  {
    title: "Danh sách bến xe Hà Nội",
    image: Logo1,
    description: "Hà Nội là một thành phố thủ đô sầm uất của Việt Nam...",
  },
  {
    title: "Bến xe Thanh Hóa",
    image: Logo2,
    description:
      "Thanh Hóa là vùng đất nổi tiếng với nhiều cảnh đẹp hùng vĩ...",
  },
  {
    title: "Bến xe tiêu biểu hai miền Nam Bắc",
    image: Logo3,
    description:
      "Từ lâu “bến xe khách” được biết đến là trung tâm kết nối giao thương...",
  },
  {
    title: "Bến xe Quy Nhơn - Bình Định",
    image: Logo4,
    description: "Bình Định thuộc vùng Duyên hải Nam Trung bộ...",
  },
];

// Hàm trộn array
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const itemsPerPage = 8;
const totalPages = 10;

const BusStationPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [busStations, setBusStations] = useState<BusStation[]>([]);

  // Tạo dữ liệu giống JS
  useEffect(() => {
    let list: BusStation[] = [];
    while (list.length < itemsPerPage * totalPages) {
      list = list.concat(shuffleArray(originalBusStations));
    }
    setBusStations(list.slice(0, itemsPerPage * totalPages));
  }, []);

  const stationsToShow = busStations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // const handleCardClick = (title: string) => {
  //   window.location.href = `../page_garage/=${encodeURIComponent(title)}`;

  // };

  const renderPagination = () => {
    const pages: (string | number)[] = [];

    pages.push("<");

    let startPage = Math.max(1, currentPage - 1);
    let endPage = Math.min(totalPages - 1, startPage + 3);

    if (endPage === totalPages - 1) {
      startPage = Math.max(1, endPage - 3);
    }

    for (let i = startPage; i <= endPage; i++) pages.push(i);
    if (endPage < totalPages - 1) pages.push("...");
    pages.push(totalPages);
    pages.push(">");

    return pages;
  };

  const clickPage = (item: string | number) => {
    if (item === "<" && currentPage > 1) setCurrentPage((p) => p - 1);
    else if (item === ">" && currentPage < totalPages)
      setCurrentPage((p) => p + 1);
    else if (typeof item === "number") setCurrentPage(item);
  };

  return (
    <div>
      <header>
        <div className="background">
          <div className="top-bar">
            <div>
              <i className="fa-solid fa-bus-simple"></i> Hệ thống đặt vé Xe Toàn
              Quốc
            </div>
            <div className="contact">
              <i className="fa-solid fa-envelope"></i> info.vivutoday@gmail.com
              | <i className="fa-solid fa-phone"></i> 1900 0152
            </div>
          </div>
        </div>

        <div className="navbar">
          <div style={{ width: "20%" }}>
            <img src={logo} alt="logo" className="logo" />
          </div>

          <label className="hamburger-menu">
            <i className="fa-solid fa-bars"></i>
          </label>

          <div className="nav-links">
            <ul>
              <li>TRANG CHỦ</li>
              <li>GIỚI THIỆU</li>
              <li className="navli">
                <NavLink to="/busstation" className="this-page">
                  Bus Station
                </NavLink>
              </li>
              <li>
                <NavLink to="/garage">Garage</NavLink>
              </li>
              <li>TUYẾN ĐƯỜNG</li>
              <li>KIỂM TRA VÉ</li>
            </ul>
          </div>

          <div style={{ width: "15%" }}>
            <div className="search-icon desktop-search">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>
        </div>
      </header>

      <main>
        <div className="title">
          <h2>BẾN XE</h2>
        </div>

        <section className="list-card">
          {stationsToShow.map((st, idx) => (
            <div
              key={idx}
              className="card"
              onClick={() => handleCardClick(st.title)}
            >
              <img src={st.image} alt={st.title} />
              <div className="card-content">
                <div className="card-title">{st.title}</div>
                <div className="card-address">
                  <p>{st.description}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        <ul className="pagination">
          {renderPagination().map((p, index) => (
            <li
              key={index}
              className={p === currentPage ? "active" : ""}
              onClick={() => clickPage(p)}
            >
              {p}
            </li>
          ))}
        </ul>

        <p style={{ padding: "20px 0", textAlign: "center" }}>
          Tập hợp các bến xe và thông tin chi tiết lịch trình, giờ khởi hành của
          các nhà xe có tại bến.
        </p>
      </main>

      {/* <footer className="footer"></footer> */}
    </div>
  );
};

export default BusStationPage;
