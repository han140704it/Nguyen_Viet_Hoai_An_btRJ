Bước 1: tải Expo Go
Bước 2: chạy expo init hoaian-geo-checkin-app
Bước 3: Cho phép truy cập vị trí 
Bước 4: Chọn ảnh và nhập trạng thái (hoặc 0) (pickImage xin quyền truy cập ảnh nếu cho phép sẽ hiện thư viện bạn chọn ảnh, nó sẽ giảm chất lượng ảnh còn 50% để lưu để không bị nặng)
Bước 5: Nhấn nút checkin (handleCheckin sẽ kiểm tra bạn có cho phép không? nếu có sẽ lấy lat, long để lưu vị trí gọi hàm saveCheckin)
Bước 6: Nhấn Map xem vị trí ( ở đây sẽ sử dụng getCheckin để load các điểm đã checkin và lấy checkin đầu tiên làm trung tâm)
Bước 6: Nhấn vào History để xem lịch sử checkin. ( ở đây sẽ sử dụng getCheckin để load các điểm đã checkin sử dụng FlatList)
Bước 7: Nhấn vào lịch sử để biết mình đã checkin ở đâu
