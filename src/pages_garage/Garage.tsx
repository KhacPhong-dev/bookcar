import { useEffect, useState } from "react";
import "./garage.css";
import { garagesData, itemsPerPage, totalPages } from "./garageData";
import { shuffleArray } from "./garageLogic";
import logo from "../assets/images/logoxin.png";
import { NavLink } from "react-router-dom";




export default function Garage() {
  
  const [garages, setGarages] = useState(garagesData);
  const [currentPage, setCurrentPage] = useState(1);

  // Lấy dữ liệu theo trang
  const paginatedData = (() => {
    const start = (currentPage - 1) * itemsPerPage;
    return garages.slice(start, start + itemsPerPage);
  })();

  // Render danh sách nhà xe
  const renderGarages = paginatedData.map((g, idx) => (
    <div className="card" key={idx}>
      <img src={g.image} alt={g.title} />
      <div className="card-content">
        <div className="card-title">{g.title}</div>
        <div className="card-address">
          <p>
            <i className="fa-solid fa-map-location-dot" /> {g.description}
          </p>
        </div>
      </div>
    </div>
  ));

  // Render pagination
  const renderPagination = () => {
    const pages: (number | string)[] = [];

    pages.push("<");
    pages.push(1);

    let start = Math.max(2, currentPage - 1);
    let end = Math.min(totalPages - 1, currentPage + 1);

    if (start > 2) pages.push("...");

    for (let i = start; i <= end; i++) pages.push(i);

    if (end < totalPages - 1) pages.push("...");

    pages.push(totalPages);
    pages.push(">");

    return pages.map((p, idx) => (
      <li
        key={idx}
        className={p === currentPage ? "active" : ""}
        onClick={() => {
          if (p === "<" && currentPage > 1) setCurrentPage(currentPage - 1);
          else if (p === ">" && currentPage < totalPages)
            setCurrentPage(currentPage + 1);
          else if (typeof p === "number") setCurrentPage(p);
        }}
      >
        {p}
      </li>
    ));
  };

  // Shuffle dữ liệu khi load component
  useEffect(() => {
    setGarages(shuffleArray(garagesData));
  }, []);

  return (
    <>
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
              <li>
                <NavLink to="/busstation">Bus Station</NavLink>
              </li>
              <li>
                <NavLink to="/garage" className="this-page">
                  Garage
                </NavLink>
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
          <h2>NHÀ XE</h2>
        </div>

        <section className="list-card">{renderGarages}</section>

        <ul className="pagination">{renderPagination()}</ul>
      </main>
    </>
  );
}
