# Ứng dụng chụp hình mỗi ngày một lần

Ứng dụng web đơn giản dùng camera trên trình duyệt để chụp ảnh **1 lần mỗi ngày**.

## Tính năng

- Mở camera bằng `getUserMedia`.
- Chụp ảnh và lưu ảnh vào `localStorage`.
- Khóa nút chụp sau khi đã chụp trong ngày.
- Hiển thị lại ảnh đã chụp trong ngày và cho phép tải về.
- Nút `Đặt lại (demo)` để xóa dữ liệu local (phục vụ demo/test).

## Chạy ứng dụng

Bạn có thể mở trực tiếp `index.html`, nhưng để camera hoạt động ổn định nên chạy qua HTTP local:

```bash
python3 -m http.server 4173
```

Sau đó mở: `http://localhost:4173`

## Lưu ý

- Giới hạn 1 lần/ngày dựa trên ngày hiện tại của thiết bị (`YYYY-MM-DD`).
- Dữ liệu chỉ lưu cục bộ trong trình duyệt.
