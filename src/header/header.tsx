import React from 'react'
import logo from "../assets/images/logoxin.png";
import BusStationPage from '../page_BusStation/BusStation';
import "./header.css"
import { NavLink } from 'react-router-dom';
const header = () => {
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
            {/* <ul>
              <li>TRANG CHỦ</li>
              <li>GIỚI THIỆU</li>
              <li className="this-page">THÔNG TIN NHÀ XE</li>
              <li>
                <link
                  rel="stylesheet"
                  src={BusStationPage}
                />
                BẾN XE
              </li>
              <li>TUYẾN ĐƯỜNG</li>
              <li>KIỂM TRA VÉ</li>
            </ul> */}
            <nav className="nav-links">
              <ul>
                <li>TRANG CHỦ</li>
                <li>GIỚI THIỆU</li>
                <li>
                  <NavLink to="/" className="this-page">
                    Bus Station
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/garage">Garage</NavLink>
                </li>
                {/* <li className="this-page">THÔNG TIN NHÀ XE</li>
                <li>BẾN XE</li> */}
                <li>TUYẾN ĐƯỜNG</li>
                <li>KIỂM TRA VÉ</li>
              </ul>
            </nav>
          </div>

          <div style={{ width: "15%" }}>
            <div className="search-icon desktop-search">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default header
