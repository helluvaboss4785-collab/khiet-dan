**Phụ lục VI**

# PHIẾU KHAI BÁO SỬ DỤNG CÔNG NGHỆ SỐ, TRÍ TUỆ NHÂN TẠO

*(PHẢI kê khai nếu có sử dụng công nghệ số, trí tuệ nhân tạo)*

---

## I. THÔNG TIN CHUNG

- **Tên dự án dự thi:** XÂY DỰNG BẢN ĐỒ GIS DI SẢN VĂN HÓA PHI VẬT THỂ GIA LAI ĐÔNG PHỤC VỤ HOẠT ĐỘNG GIÁO DỤC VÀ PHÁT TRIỂN DU LỊCH ĐỊA PHƯƠNG.
- **Lĩnh vực dự thi:** Khoa học xã hội và hành vi
- **Họ và tên học sinh/nhóm trưởng:** Nguyễn Linh Chi
- **Họ và tên thành viên (nếu có):** Dương Hoàng Khiết Đan
- **Họ và tên người hướng dẫn nghiên cứu:** Trần Thị Ái Nhi
- **Cơ sở giáo dục:** THPT Quốc Học Quy Nhơn
- **Đơn vị dự thi:** THPT Quốc Học Quy Nhơn

---

## II. KÊ KHAI SỬ DỤNG CÔNG NGHỆ SỐ, TRÍ TUỆ NHÂN TẠO

### 1. Công cụ sử dụng

| TT | Tên công cụ công nghệ số, trí tuệ nhân tạo | Công việc/nội dung sử dụng công cụ công nghệ số, trí tuệ nhân tạo | Mức độ sử dụng công cụ công nghệ số, trí tuệ nhân tạo | Ghi chú |
| :-: | :--- | :--- | :--- | :--- |
| 1. | **Google Gemini / Antigravity** *(Trí tuệ nhân tạo)* | Hỗ trợ gợi ý cấu trúc mã nguồn WebGIS (HTML5/CSS3/JavaScript), tối ưu logic chuyển đổi hệ quy chiếu & chuẩn xuất dữ liệu không gian, cấu trúc hồ sơ 7 trường cho 5 di sản và 43 điểm ghim, rà soát lỗi chính tả và biên tập nội dung hiển thị trên giao diện web. | **Hỗ trợ tham khảo kỹ thuật lập trình và biên tập** *(nhóm tự kiểm chứng toàn bộ mã nguồn, tọa độ, tư liệu và nguồn trích dẫn)*. | Không dùng AI để tạo số liệu khảo sát hay tọa độ giả định. |
| 2. | **Leaflet (v1.9.4) & OpenStreetMap** *(Công nghệ số — WebGIS)* | Xây dựng bản đồ số tương tác hiển thị 43 điểm ghim di sản văn hóa phi vật thể, kết hợp chế độ bản đồ đồ họa SVG ngoại tuyến (`js/map.js`), bộ lọc theo nhóm di sản/cấp công nhận/trạng thái kiểm chứng và tuyến tham quan du lịch văn hóa. | **Công cụ cốt lõi** xây dựng giao diện bản đồ số tương tác trực tuyến và ngoại tuyến. | Thư viện mã nguồn mở. |
| 3. | **Mô-đun chuẩn hóa GIS (`js/gis.js`)** *(Công nghệ số — OGC & CRS)* | Hỗ trợ xuất/nhập dữ liệu không gian theo chuẩn OGC (`GeoJSON RFC 7946`, `KML 2.2`, `WKT`), chuyển đổi hệ quy chiếu (`WGS 84 EPSG:4326`, `Web Mercator EPSG:3857`, `UTM Zone 49N EPSG:32649`) và phân tích không gian (đo khoảng cách Haversine, diện tích đa giác cầu, vùng đệm Buffer). | **Thành phần xử lý dữ liệu không gian cốt lõi** của phần mềm WebGIS. | Do nhóm lập trình tích hợp trực tiếp vào ứng dụng. |
| 4. | **OpenWeatherMap API & Open-Meteo API** *(Công nghệ số — Dữ liệu thời tiết)* | Kết nối dữ liệu thời tiết thực tế (nhiệt độ, độ ẩm, tốc độ gió, trạng thái thời tiết) tại các điểm di sản và 3 vùng du lịch (Quy Nhơn — Ven biển, Tây Sơn & Phú Gia, Hoài Nhơn — Phía Bắc) để đưa ra khuyến nghị tham quan phù hợp (`js/weather.js`). | **Tích hợp dịch vụ dữ liệu thời gian thực** bổ trợ cho tính năng du lịch. | Có cơ chế hiển thị trạng thái trung thực khi ngoại tuyến. |
| 5. | **QRCode.js, HTML5 Web Audio / Video & LocalStorage** *(Công nghệ số — Tương tác)* | Tạo mã QR động cho từng điểm/tuyến di sản (`js/qrcode.min.js`) phục vụ gắn thẻ tại thực địa; phát âm thanh mô phỏng hô thai Bài chòi (Web Audio API), trình chiếu video/podcast tư liệu (`js/experiences.js`) và lưu trữ cục bộ phiếu khảo sát/đóng góp trên trình duyệt (`js/app.js`). | **Công cụ xây dựng 5 mô-đun trải nghiệm đặc thù** và kết nối thực địa. | Hoạt động trực tiếp trên trình duyệt web, không thu thập dữ liệu cá nhân. |
| 6. | **GitHub & GitHub Pages (`github.io`)** *(Công nghệ số — Lưu trữ & Triển khai)* | Quản lý phiên bản mã nguồn (Git) và xuất bản ứng dụng web tĩnh trực tuyến phục vụ truy cập nhanh qua liên kết và mã QR. | **Nền tảng lưu trữ và vận hành** sản phẩm số của dự án. | Đồng bộ trực tuyến với kho mã nguồn dự án. |

---

### 2. Minh chứng sử dụng trí tuệ nhân tạo

> *Vì không xuất toàn bộ nhật ký thô có thể chứa thông tin môi trường cá nhân, nhóm cung cấp bản tóm tắt các nhóm câu lệnh và phản hồi liên quan trực tiếp đến dự án:*

| Tên công cụ: Google Gemini / Antigravity |
| :--- |
| **Tóm tắt các câu lệnh và phản hồi:**<br><br>**1. Thiết kế và nâng cấp mô-đun WebGIS (`js/gis.js`, `js/map.js`):**<br>- *Câu lệnh tóm tắt:* Yêu cầu gợi ý thuật toán chuyển đổi tọa độ từ WGS 84 (`EPSG:4326`) sang Web Mercator (`EPSG:3857`) và UTM Zone 49N (`EPSG:32649`), công thức tính khoảng cách trắc địa Haversine, xuất/nhập dữ liệu chuẩn OGC (`GeoJSON`, `KML`, `WKT`), vùng đệm Buffer và cơ chế chuyển đổi mượt giữa Leaflet trực tuyến với bản đồ SVG ngoại tuyến.<br>- *Phản hồi & xử lý của nhóm:* AI đề xuất cấu trúc hàm JavaScript chuẩn hóa và cách khắc phục lỗi sự kiện click popup trên Leaflet; nhóm trực tiếp chạy thử, kiểm tra độ chính xác phép chiếu với tọa độ thực tế tại Gia Lai Đông và tích hợp vào mã nguồn.<br><br>**2. Cấu trúc hóa cơ sở dữ liệu di sản 7 trường và 5 mô-đun trải nghiệm (`js/data.js`, `js/experiences.js`):**<br>- *Câu lệnh tóm tắt:* Yêu cầu đề xuất cấu trúc dữ liệu thống nhất 7 trường thông tin cho 5 nhóm di sản (Nghề chằm nón ngựa Phú Gia, Nghệ thuật Bài chòi, Lễ hội Cầu ngư, Nghệ thuật Tuồng, Võ cổ truyền Bình Định) và thiết kế giao diện 5 mô-đun tương tác riêng biệt (quy trình 10 công đoạn chằm nón, trò chơi hô thai Bài chòi kèm âm thanh/video, diễn trình Cầu ngư, mặt nạ Tuồng, tra cứu Võ cổ truyền).<br>- *Phản hồi & xử lý của nhóm:* AI gợi ý cấu trúc đối tượng `HERITAGE_DATA` và khung HTML/JS cho từng tab trải nghiệm; nhóm tự sưu tầm, đối chiếu và nhập toàn bộ nội dung văn hóa, 43 điểm tọa độ công khai, hình ảnh, video tư liệu và liên kết nguồn chính thống (UNESCO, Bộ VHTTDL, Sở VHTTDL Gia Lai, Báo Chính phủ, VOV).<br><br>**3. Tích hợp API thời tiết thực tế và hệ thống mã QR (`js/weather.js`, `js/app.js`):**<br>- *Câu lệnh tóm tắt:* Yêu cầu hướng dẫn gọi API thời tiết OpenWeatherMap / Open-Meteo có bộ nhớ đệm (cache) và chế độ an toàn khi mất mạng, đồng thời tích hợp `QRCode.js` để tạo và tải mã QR cho từng điểm di sản hoặc liên kết trang web.<br>- *Phản hồi & xử lý của nhóm:* AI cung cấp mẫu xử lý bất đồng bộ (`fetch`), chuẩn hóa dữ liệu thời tiết và xuất ảnh từ thẻ `<canvas>`; nhóm hiệu chỉnh các ngưỡng cảnh báo thời tiết vùng biển/nội địa và kiểm thử quét mã QR trên điện thoại.<br><br>**4. Rà soát lỗi biên tập văn bản và tối ưu giao diện (`index.html`, `css/styles.css`):**<br>- *Câu lệnh tóm tắt:* Yêu cầu kiểm tra lỗi chính tả tiếng Việt, tính nhất quán thuật ngữ và sửa lỗi hiển thị trên thiết bị di động (modal `z-index`, bố cục thẻ).<br>- *Phản hồi & xử lý của nhóm:* AI chỉ ra các lỗi chính tả và xung đột CSS; nhóm rà soát lại toàn bộ nội dung trước khi xác nhận xuất bản.<br><br>**Cam kết liêm chính khoa học:** Toàn bộ tọa độ điểm di sản, tài liệu tham khảo và dữ liệu khảo sát trong dự án đều được nhóm tự đối chiếu, kiểm chứng theo Phụ lục V; AI không được sử dụng để tạo lập hoặc suy diễn dữ liệu thực địa. |

---

*Gia Lai, ngày …… tháng …… năm 202…*

| Người hướng dẫn nghiên cứu | Học sinh/Trưởng nhóm | Thành viên |
| :---: | :---: | :---: |
| *(Ký, ghi rõ họ tên)* | *(Ký, ghi rõ họ tên)* | *(Ký, ghi rõ họ tên)* |
| **Trần Thị Ái Nhi** | **Nguyễn Linh Chi** | **Dương Hoàng Khiết Đan** |
