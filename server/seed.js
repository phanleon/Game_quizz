const { Question } = require('./models');

const questions = [
    { question: "Lớp 3 trong mô hình OSI có tên tiếng Anh là gì?", option_a: "Data Link Layer", option_b: "Network Layer", option_c: "Transport Layer", option_d: "Physical Layer", correct: 1 },
    { question: "Thiết bị đặc trưng nhất hoạt động tại Lớp 3 là gì?", option_a: "Hub", option_b: "Switch", option_c: "Router", option_d: "Repeater", correct: 2 },
    { question: "Đơn vị dữ liệu (PDU) tại Lớp 3 được gọi là gì?", option_a: "Frame", option_b: "Segment", option_c: "Packet", option_d: "Bit", correct: 2 },
    { question: "Địa chỉ nào sau đây được sử dụng tại Lớp 3?", option_a: "Địa chỉ MAC", option_b: "Địa chỉ IP", option_c: "Số Port", option_d: "Tên miền (Domain)", correct: 1 },
    { question: "Chức năng chính của Lớp 3 là gì?", option_a: "Nén dữ liệu", option_b: "Định tuyến (Routing)", option_c: "Mã hóa dữ liệu", option_d: "Quản lý phiên làm việc", correct: 1 },
    { question: "Giao thức nào phổ biến nhất ở Lớp 3 hiện nay?", option_a: "HTTP", option_b: "FTP", option_c: "IP (Internet Protocol)", option_d: "TCP", correct: 2 },
    { question: "IPv4 có độ dài bao nhiêu bit?", option_a: "16 bit", option_b: "32 bit", option_c: "48 bit", option_d: "128 bit", correct: 1 },
    { question: "Lớp 3 nằm giữa hai lớp nào trong mô hình OSI?", option_a: "Lớp 1 và Lớp 2", option_b: "Lớp 2 và Lớp 4", option_c: "Lớp 4 và Lớp 5", option_d: "Lớp 5 và Lớp 6", correct: 1 },
    { question: "Lệnh 'ping' sử dụng giao thức nào ở Lớp 3 để kiểm tra kết nối?", option_a: "UDP", option_b: "ICMP", option_c: "SMTP", option_d: "ARP", correct: 1 },
    { question: "Địa chỉ IP nào sau đây là địa chỉ Loopback (tự kiểm tra)?", option_a: "8.8.8.8", option_b: "192.168.1.1", option_c: "127.0.0.1", option_d: "255.255.255.255", correct: 2 },
    { question: "Router sử dụng bảng gì để quyết định hướng đi của gói tin?", option_a: "Bảng MAC", option_b: "Bảng Định tuyến (Routing Table)", option_c: "Bảng danh bạ", option_d: "Bảng tần số", correct: 1 },
    { question: "Khi gói tin quá lớn để đi qua một liên kết, Lớp 3 sẽ làm gì?", option_a: "Xóa gói tin", option_b: "Nén gói tin", option_c: "Phân đoạn (Fragmentation)", option_d: "Tăng tốc độ đường truyền", correct: 2 },
    { question: "Địa chỉ IPv6 được biểu diễn dưới dạng nào?", option_a: "Hệ thập phân (Số từ 0-9)", option_b: "Hệ thập lục phân (Hexadecimal)", option_c: "Chỉ gồm chữ cái", option_d: "Hệ nhị phân (0 và 1)", correct: 1 },
    { question: "TTL (Time To Live) trong gói tin IP có tác dụng gì?", option_a: "Tăng tốc độ truyền", option_b: "Chống lặp vòng vô tận", option_c: "Mã hóa gói tin", option_d: "Đo dung lượng gói tin", correct: 1 },
    { question: "Thành phần nào của địa chỉ IP giúp xác định mạng (Network ID)?", option_a: "Số Port", option_b: "Subnet Mask", option_c: "Địa chỉ MAC", option_d: "Tên máy tính", correct: 1 },
    { question: "Giao thức IP được coi là giao thức:", option_a: "Hướng kết nối", option_b: "Không hướng kết nối (Connectionless)", option_c: "Tuyệt đối an toàn", option_d: "Chỉ dùng cho mạng dây", correct: 1 },
    { question: "Thiết bị nào sau đây KHÔNG thuộc Lớp 3?", option_a: "Router", option_b: "L3 Switch", option_c: "Hub", option_d: "Cổng mặc định (Gateway)", correct: 2 },
    { question: "Một Router có thể kết nối bao nhiêu mạng khác nhau?", option_a: "Chỉ 1 mạng", option_b: "Ít nhất 2 mạng", option_c: "Luôn luôn là 4 mạng", option_d: "Vô hạn mạng", correct: 1 },
    { question: "Địa chỉ IP nào dùng để gửi dữ liệu tới TẤT CẢ máy trong một mạng?", option_a: "Unicast address", option_b: "Broadcast address", option_c: "Loopback address", option_d: "Private address", correct: 1 },
    { question: "Giao thức nào giúp cấp địa chỉ IP tự động cho máy tính?", option_a: "DNS", option_b: "DHCP", option_c: "HTTP", option_d: "ARP", correct: 1 },
    { question: "IPv4 chia địa chỉ IP thành bao nhiêu lớp chính (A, B, C...)?", option_a: "3 lớp", option_b: "5 lớp", option_c: "10 lớp", option_d: "Không chia lớp", correct: 1 },
    { question: "Giao thức định tuyến 'RIP' sử dụng yếu tố nào để chọn đường đi?", option_a: "Tốc độ đường truyền", option_b: "Số bước nhảy (Hop count)", option_c: "Độ tin cậy của dây cáp", option_d: "Giá tiền thuê mạng", correct: 1 },
    { question: "Trong địa chỉ IP, phần 'Host ID' dùng để định danh cái gì?", option_a: "Định danh mạng", option_b: "Định danh thiết bị cụ thể", option_c: "Định danh quốc gia", option_d: "Định danh người dùng", correct: 1 },
    { question: "Cổng mặc định (Default Gateway) thường là địa chỉ của thiết bị nào?", option_a: "Máy in", option_b: "Máy chủ Web", option_c: "Router kết nối với mạng ngoài", option_d: "Bàn phím mạng", correct: 2 },
    { question: "Địa chỉ IP 192.168.1.5 thuộc lớp nào?", option_a: "Lớp A", option_b: "Lớp B", option_c: "Lớp C", option_d: "Lớp D", correct: 2 },
    { question: "Lớp 3 thực hiện chức năng gì khi nhận gói tin từ Lớp 4?", option_a: "Đóng gói (Encapsulation)", option_b: "Giải nén", option_c: "Chuyển thành tín hiệu điện", option_d: "Kiểm tra lỗi chính tả", correct: 0 },
    { question: "IPv6 ra đời để giải quyết vấn đề lớn nhất nào?", option_a: "Mạng bị chậm", option_b: "Cạn kiệt địa chỉ IPv4", option_c: "Lỗi phần mềm", option_d: "Dây cáp bị hỏng", correct: 1 },
    { question: "Phần Header của gói tin IP chứa thông tin quan trọng nào?", option_a: "Mật khẩu Facebook", option_b: "Địa chỉ IP nguồn và đích", option_c: "Hình ảnh đại diện", option_d: "Tốc độ quạt của máy tính", correct: 1 },
    { question: "Định tuyến tĩnh (Static Routing) là gì?", option_a: "Router tự học đường đi", option_b: "Người quản trị tự nhập đường đi bằng tay", option_c: "Đường đi thay đổi liên tục", option_d: "Mạng không có Router", correct: 1 },
    { question: "Số lượng bit của phần Host ID càng lớn thì:", option_a: "Mạng càng chạy nhanh", option_b: "Càng có nhiều máy tính có thể kết nối vào mạng đó", option_c: "Mạng càng bảo mật", option_d: "Dây cáp mạng càng dài", correct: 1 }
];

const seedDB = async () => {
    try {
        await Question.destroy({ where: {}, truncate: true }); // Xóa câu hỏi cũ
        await Question.bulkCreate(questions);
        console.log("✅ Đã nạp 30 câu hỏi IP EXPRESS vào MySQL mượt mà!");
        process.exit();
    } catch (err) {
        console.error("❌ Lỗi nạp dữ liệu:", err);
        process.exit(1);
    }
};

seedDB();