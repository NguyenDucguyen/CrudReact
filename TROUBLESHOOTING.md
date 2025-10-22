# Troubleshooting - Vấn đề tạo người dùng

## 🔍 Kiểm tra cơ bản

### 1. Kiểm tra server có đang chạy không

```bash
# Terminal 1: Chạy backend
npm run start-api

# Terminal 2: Chạy frontend
npm run start-app
```

### 2. Kiểm tra console browser

- Mở Developer Tools (F12)
- Chọn tab Console
- Xem có lỗi gì không

### 3. Kiểm tra Network tab

- Mở Developer Tools (F12)
- Chọn tab Network
- Thử tạo user và xem request/response

## 🚨 Các lỗi thường gặp

### Lỗi 1: "Failed to fetch"

**Nguyên nhân**: Backend server không chạy
**Giải pháp**:

```bash
npm run start-api
```

### Lỗi 2: "HTTP error! status: 500"

**Nguyên nhân**: Lỗi server
**Giải pháp**: Kiểm tra console terminal chạy server

### Lỗi 3: "User created successfully" nhưng không hiển thị

**Nguyên nhân**: Có thể do phân trang
**Giải pháp**: Refresh trang hoặc chuyển về trang 1

## 🧪 Test API trực tiếp

### Sử dụng file test-api.html

1. Mở file `test-api.html` trong browser
2. Click "Test Create User"
3. Xem kết quả

### Sử dụng Postman/Insomnia

```http
POST http://localhost:3001/users
Content-Type: application/json

{
  "username": "Test User",
  "role": "user",
  "department": "IT",
  "address": "Test Address",
  "avatar": "https://via.placeholder.com/150/FF0000/FFFFFF?text=TU"
}
```

### Sử dụng curl

```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "Test User",
    "role": "user",
    "department": "IT",
    "address": "Test Address",
    "avatar": "https://via.placeholder.com/150/FF0000/FFFFFF?text=TU"
  }'
```

## 🔧 Sửa lỗi

### 1. Restart server

```bash
# Dừng server (Ctrl+C)
# Chạy lại
npm run start-api
```

### 2. Kiểm tra port

- Đảm bảo port 3001 không bị chiếm
- Thay đổi port trong `server.js` nếu cần

### 3. Kiểm tra db.json

- Đảm bảo file có quyền ghi
- Kiểm tra cú pháp JSON

### 4. Clear browser cache

- Hard refresh (Ctrl+Shift+R)
- Clear localStorage

## 📋 Checklist kiểm tra

- [ ] Backend server đang chạy (port 3001)
- [ ] Frontend đang chạy (port 3000)
- [ ] Không có lỗi trong console browser
- [ ] Không có lỗi trong terminal server
- [ ] db.json có quyền ghi
- [ ] Form validation pass
- [ ] API request được gửi (Network tab)

## 🆘 Nếu vẫn không được

1. **Copy lỗi chính xác** từ console
2. **Chụp màn hình** Network tab
3. **Kiểm tra** terminal chạy server
4. **Restart** cả frontend và backend
5. **Xóa** node_modules và cài lại:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## 📞 Liên hệ hỗ trợ

Nếu vẫn gặp vấn đề, hãy cung cấp:

- Lỗi chính xác từ console
- Screenshot Network tab
- Log từ terminal server
- Phiên bản Node.js: `node --version`
- Phiên bản npm: `npm --version`


