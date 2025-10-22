# ECME - User Management System

Ứng dụng quản lý người dùng với đầy đủ chức năng CRUD, authentication và phân trang.

## Tính năng

### 🔐 Authentication

- **Đăng nhập**: Form với username và password
- **Đăng xuất**: Nút logout trong header
- **Protected Routes**: Bảo vệ các trang yêu cầu đăng nhập
- **Demo Account**: larry / larry123

### 👥 Quản lý người dùng

- **Danh sách người dùng**: Hiển thị dạng bảng với các cột: ID, Avatar, Username, Role, Department, Address, Actions
- **Tạo mới**: Form tạo người dùng mới
- **Xem chi tiết**: Trang hiển thị thông tin đầy đủ của người dùng
- **Cập nhật**: Form chỉnh sửa thông tin người dùng
- **Xóa**: Xác nhận trước khi xóa người dùng

### 📊 Phân trang

- **Pagination**: Điều hướng giữa các trang
- **Page Size**: Tùy chọn hiển thị 5, 10, 15, 20 người dùng mỗi trang
- **Responsive**: Giao diện thích ứng với các thiết bị

### 🎨 Giao diện

- **Modern UI**: Thiết kế hiện đại với Material Design
- **Responsive**: Tương thích mobile và desktop
- **SCSS Modules**: Styling có tổ chức và dễ bảo trì
- **Loading States**: Hiển thị trạng thái loading
- **Error Handling**: Xử lý lỗi và thông báo

## Cấu trúc dự án

```
src/
├── components/          # React components
│   ├── Header.jsx      # Header với navigation và logout
│   ├── Footer.jsx      # Footer với thông tin liên hệ
│   ├── HomePage.jsx    # Trang chủ hiển thị danh sách users
│   ├── UserForm.jsx    # Form tạo/sửa user
│   ├── UserDetail.jsx  # Trang chi tiết user
│   ├── SignIn.jsx      # Trang đăng nhập
│   └── LayoutRoot.jsx  # Layout chính
├── contexts/           # React Context
│   └── AuthContext.jsx # Quản lý authentication state
├── services/           # API services
│   └── api.js         # Các hàm gọi API
├── styles/            # SCSS modules
└── App.jsx            # Component chính với routing
```

## Cài đặt và chạy

### Yêu cầu

- Node.js (v14 trở lên)
- npm hoặc yarn

### Cài đặt dependencies

```bash
npm install
```

### Chạy ứng dụng

```bash
npm start
```

Ứng dụng sẽ chạy trên:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## API Endpoints

### Users

- `GET /users?_page=1&_limit=10` - Lấy danh sách users với phân trang
- `GET /users/:id` - Lấy thông tin user theo ID
- `POST /users` - Tạo user mới
- `PUT /users/:id` - Cập nhật user
- `DELETE /users/:id` - Xóa user

### Authentication

- `POST /login` - Đăng nhập (simulated)

## Cấu trúc dữ liệu User

```json
{
  "id": "string",
  "username": "string",
  "role": "admin|manager|user|developer|tester",
  "department": "IT|HR|Sales|Marketing|Finance|Operations",
  "address": "string",
  "avatar": "string (URL)"
}
```

## Công nghệ sử dụng

- **Frontend**: React 19, React Router DOM 7
- **Styling**: SCSS Modules
- **Backend**: JSON Server với custom middleware
- **State Management**: React Context API
- **Build Tool**: Create React App
- **Package Manager**: npm

## Tính năng bổ sung

- **Form Validation**: Kiểm tra dữ liệu đầu vào
- **Error Handling**: Xử lý lỗi API và validation
- **Loading States**: Hiển thị trạng thái loading
- **Responsive Design**: Tương thích mobile
- **Accessibility**: Hỗ trợ accessibility cơ bản

## Hướng dẫn sử dụng

1. **Đăng nhập**: Sử dụng tài khoản demo `larry` / `larry123`
2. **Xem danh sách**: Trang chủ hiển thị danh sách users
3. **Tạo mới**: Click "Add New User" để tạo user mới
4. **Xem chi tiết**: Click icon mắt để xem thông tin chi tiết
5. **Chỉnh sửa**: Click icon bút để sửa thông tin
6. **Xóa**: Click icon thùng rác để xóa user
7. **Phân trang**: Sử dụng navigation ở cuối bảng
8. **Đăng xuất**: Click "Logout" trong header

## Phát triển

### Thêm user mới

1. Click "Add New User"
2. Điền đầy đủ thông tin (các trường có dấu \* là bắt buộc)
3. Click "Create User"

### Chỉnh sửa user

1. Click icon bút trên user cần sửa
2. Thay đổi thông tin
3. Click "Update User"

### Xóa user

1. Click icon thùng rác
2. Xác nhận trong modal
3. Click "Delete"

## Troubleshooting

### Lỗi thường gặp

- **Port 3001 đã được sử dụng**: Thay đổi port trong `server.js`
- **API không phản hồi**: Kiểm tra json-server có đang chạy không
- **Lỗi CORS**: Đã được xử lý bởi json-server

### Debug

- Kiểm tra console browser để xem lỗi JavaScript
- Kiểm tra Network tab để xem API calls
- Kiểm tra terminal để xem lỗi server
