import img1 from "../assets/images/nha-xe-thanh-nhung-bac-giang-lao-cai-414x297.jpg.png";
import img2 from "../assets/images/nha-xe-xuan-quynh-e1732075961539-414x297.jpg.png";
import img3 from "../assets/images/nha-xe-quang-giang-1-414x297.jpg.png";
import img4 from "../assets/images/nha-xe-van-nam-414x298.jpg.png";
import img5 from "../assets/images/nha-xe-chi-tam-414x297.jpg.png";
import img6 from "../assets/images/nha-xe-hong-thinh-1-e1732000217142-414x298.jpg.png";
import img7 from "../assets/images/nha-xe-binh-ha-nam-dinh-vinh-phuc-414x297.jpg.png";


export const originalGarages = [
  {
    title: "Nhà xe Thanh Nhung",
    image:
      img1,
    description: "Trụ sở chính: 446 Xương Giang, P. Ngô Quyền, Tp. Bắc Giang",
  },
  {
    title: "Nhà xe Xuân Quỳnh",
    image:
      img2,
    description: "Trụ sở chính: 38 Bùi Thị Xuân, Hải Phòng",
  },
  {
    title: "Nhà xe Quang Giang",
    image:
      img3,
    description: "Trụ sở chính: 101 Nguyễn Trãi, TP. Hà Giang",
  },
  {
    title: "Nhà xe Văn Năm",
    image: img4,
    description: "Trụ sở chính: X. Phượng Vĩ, Cẩm Khê, Phú Thọ",
  },
  {
        title: "Nhà xe Chí Tâm",
        image: img5,
        description: "Trụ sở chính: Thôn Tân Lập 4, X. Pơng Đrang, H. Krông Búk, Đắk Lắk"
    },
    {
        title: "Nhà xe Hồng Thịnh",
        image: img6,
        description: "Trụ sở chính: 62 Phạm Văn Đồng, Tổ 1, P. Hưng Thành, Tuyên Quang"
    },
    {
        title: "Nhà xe Bính Hà",
        image: img7,
        description: "Trụ sở chính: Quốc Lộ 21B, X. Hải Quang, H. Hải Hậu, Nam Định"
    },
    {
        title: "Nhà xe Khang Phát",
        image: img4,
        description: "Trụ sở chính: 238 Nguyễn Tất Thành, TT Krông Kmar,..."
    }
];

export const itemsPerPage = 8;
export const totalPages = 10;

// Tạo list 80 items
export const garagesData = Array(totalPages * itemsPerPage)
  .fill(0)
  .flatMap(() => originalGarages);
