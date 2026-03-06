# VideoCallWhiteBoard

## Mô tả dự án

VideoCallWhiteBoard là một ứng dụng web cho phép người dùng tham gia các cuộc họp video trực tuyến với tính năng bảng trắng chia sẻ. Dự án bao gồm backend được xây dựng bằng Node.js và Express, cùng với frontend sử dụng React và Vite.

## Tính năng chính

- **Xác thực người dùng**: Đăng nhập và quản lý tài khoản
- **Quản lý cuộc họp**: Tạo, tham gia và quản lý các cuộc họp
- **Video call**: Gọi video thời gian thực
- **Bảng trắng**: Chia sẻ và vẽ trên bảng trắng trong cuộc họp

## Công nghệ sử dụng

### Backend
- **Node.js** với **Express.js** cho server
- **MongoDB** với **Mongoose** cho cơ sở dữ liệu
- **JWT** cho xác thực
- **bcrypt** cho mã hóa mật khẩu
- **CORS** cho xử lý cross-origin

### Frontend
- **React** với **Vite** cho build tool
- **React Router DOM** cho routing
- **Cloudflare RealtimeKit** cho video call và realtime features
- **TailwindCSS** cho styling

## Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js (phiên bản 16 trở lên)
- MongoDB (hoặc kết nối đến MongoDB Atlas)
- npm hoặc yarn

### Cài đặt

1. Clone repository:
   ```bash
   git clone <repository-url>
   cd VideoCallWhiteBoard
   ```

2. Cài đặt dependencies cho backend:
   ```bash
   cd backend
   npm install
   ```

3. Cài đặt dependencies cho frontend:
   ```bash
   cd ../frontend
   npm install
   ```

### Cấu hình

1. Tạo file `.env` trong thư mục `backend`:
   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/videocallwhiteboard
   CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
   CLOUDFLARE_APP_ID=your_cloudflare_app_id
   CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
   ```

2. Đảm bảo MongoDB đang chạy trên máy local hoặc cập nhật `MONGO_URI` cho kết nối remote.

### Chạy ứng dụng

1. Chạy backend:
   ```bash
   cd backend
   npm start
   ```
   Server sẽ chạy trên `http://localhost:3000`

2. Chạy frontend (trong terminal khác):
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend sẽ chạy trên `http://localhost:5173`

3. Mở trình duyệt và truy cập `http://localhost:5173`

## Cấu trúc dự án

```
VideoCallWhiteBoard/
├── backend/
│   ├── app.js                 # Cấu hình Express app
│   ├── server.js              # Khởi động server
│   ├── package.json
│   └── src/
│       ├── config/
│       │   └── db.js          # Kết nối MongoDB
│       ├── middlewares/
│       ├── modules/
│       │   ├── meeting/       # Module quản lý cuộc họp
│       │   │   ├── meeting.controller.js
│       │   │   ├── meeting.instance.js
│       │   │   ├── meeting.model.js
│       │   │   ├── meeting.route.js
│       │   │   └── meeting.service.js
│       │   └── user/          # Module quản lý người dùng
│       │       ├── user.controller.js
│       │       ├── user.model.js
│       │       ├── user.route.js
│       │       └── user.service.js
│       └── utils/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── src/
│       ├── App.jsx            # Component chính
│       ├── main.jsx           # Entry point
│       ├── api/
│       │   └── fetchApi.js    # API calls
│       ├── assets/
│       ├── module/
│       │   ├── auth/          # Module xác thực
│       │   │   └── AuthPage.jsx
│       │   └── meeting/       # Module cuộc họp
│       │       ├── MeetingApi.js
│       │       ├── MeetingContext.jsx
│       │       ├── MeetingPage.jsx
│       │       ├── MeetingUI.jsx
│       │       └── components/
│       │           ├── ActiveMeeting.jsx
│       │           ├── CreateMeeting.jsx
│       │           ├── JoinMeeting.jsx
│       │           └── WhiteboardController.jsx
│       └── ...
└── README.md
```

## API Endpoints

### User Routes
- `POST /user/register` - Đăng ký người dùng mới
- `POST /user/login` - Đăng nhập
- `GET /user/profile` - Lấy thông tin profile

### Meeting Routes
- `POST /meeting/create` - Tạo cuộc họp mới
- `GET /meeting/:id` - Lấy thông tin cuộc họp
- `POST /meeting/:id/join` - Tham gia cuộc họp
- `DELETE /meeting/:id` - Xóa cuộc họp

## Phát triển

### Scripts hữu ích

Backend:
- `npm start` - Chạy server với nodemon

Frontend:
- `npm run dev` - Chạy dev server
- `npm run build` - Build cho production
- `npm run lint` - Chạy ESLint
- `npm run preview` - Preview build

### Linting và Formatting

Frontend sử dụng ESLint cho linting. Chạy `npm run lint` để kiểm tra code.

## Đóng góp

1. Fork dự án
2. Tạo branch cho feature mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## Giấy phép

Dự án này sử dụng giấy phép ISC.

## Liên hệ

Nếu bạn có câu hỏi hoặc cần hỗ trợ, vui lòng tạo issue trên GitHub.