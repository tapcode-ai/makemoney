# 🚀 MakeMoney - Kiếm tiền từ lập trình Web với AI

Dự án này bao gồm **4 website mẫu** được xây dựng bằng **Next.js 14 + TypeScript + TailwindCSS**, hoàn toàn do AI (Cline + DeepSeek) tạo ra.

## 📁 Cấu trúc dự án

```
makemoney/
├── portfolio/          # Portfolio cá nhân - demo cho khách
├── landing-demo-1/     # Web giới thiệu doanh nghiệp
├── landing-demo-2/     # Web bán hàng thời trang
├── landing-demo-3/     # Web đặt lịch Spa
└── package.json        # Scripts quản lý chung
```

## 🛠 Công nghệ sử dụng

- **Next.js 14** - Framework React
- **TypeScript** - Strict mode
- **TailwindCSS** - Styling
- **AI**: Cline + DeepSeek trên VS Code

## 🚀 Cách chạy local

### Portfolio
```bash
npm run portfolio:dev
```

### Demo 1 - Web doanh nghiệp
```bash
npm run demo1:dev
```

### Demo 2 - Web bán hàng
```bash
npm run demo2:dev
```

### Demo 3 - Web đặt lịch
```bash
npm run demo3:dev
```

### Build toàn bộ
```bash
npm run portfolio:build
npm run demo1:build
npm run demo2:build
npm run demo3:build
```

## 🌐 Deploy lên Netlify (Miễn phí)

### Cách 1: Deploy qua GitHub (tự động - khuyên dùng)

1. **Push code lên GitHub:**
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USER/makemoney.git
   git push -u origin main
   ```

2. **Vào https://app.netlify.com** → Đăng nhập bằng GitHub
3. **Click "Add new site" → "Import an existing project"**
4. **Chọn repository `makemoney`**
5. **Cấu hình build cho từng project:**
   - **Base directory**: `portfolio` (hoặc `landing-demo-1`, `landing-demo-2`, `landing-demo-3`)
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
6. **Click "Deploy site"**

> 💡 **Mẹo:** Mỗi project là một website riêng, bạn cần deploy 4 lần để có 4 link Netlify khác nhau (portfolio.netlify.app, demo1.netlify.app, ...)

### Cách 2: Deploy bằng Netlify CLI

```bash
# 1. Cài Netlify CLI
npm install -g netlify-cli

# 2. Đăng nhập
netlify login

# 3. Deploy từng project
cd portfolio && netlify deploy --prod --dir=out
cd ../landing-demo-1 && netlify deploy --prod --dir=out
cd ../landing-demo-2 && netlify deploy --prod --dir=out
cd ../landing-demo-3 && netlify deploy --prod --dir=out
```

### Cách 3: Kéo thả thủ công

1. Build từng project: `cd portfolio && npm run build`
2. Folder `out/` sẽ được tạo
3. Vào Netlify → kéo thả folder `out/` vào

## 💰 Cách kiếm tiền

### 1. Bán website cho doanh nghiệp nhỏ
- **Giá**: 3-10 triệu/website
- **Khách hàng**: Quán cafe, spa, shop thời trang, nhà hàng, tiệm nail, salon tóc
- **Cách tiếp cận**:
  - **Facebook**: Vào group "Hội kinh doanh", "Chủ shop online" → comment giúp đỡ
  - **Zalo**: Tìm qua Zalo OA, nhắn tin trực tiếp
  - **Trực tiếp**: Đi dọc phố, vào các shop nhỏ hỏi "Có cần web không?"
  - **Kịch bản**: "Em làm web cho các shop nhỏ, giá chỉ từ 3 triệu. Anh/chị có muốn xem demo không?"

### 2. Dịch vụ SEO & Marketing
- **Giá**: 2-5 triệu/tháng
- **Dịch vụ**: Tối ưu SEO Google, Google Ads, Facebook Ads
- **Bán kèm**: Sau khi làm web xong, hỏi khách có muốn chạy quảng cáo không

### 3. Bảo trì & Hosting
- **Giá**: 500k-2 triệu/tháng
- **Bao gồm**: Hosting (Netlify free), domain (100k-200k/năm), backup, cập nhật nội dung
- **Mẹo**: Netlify có gói free, bạn chỉ mất tiền domain ~100k/năm, thuê khách 500k/tháng → lời to

### 4. Dạy lập trình AI
- **Giá**: 1-3 triệu/khóa
- **Đối tượng**: Người mới bắt đầu, sinh viên, người đi làm muốn chuyển ngành
- **Nội dung**: Dạy cách dùng Cline + DeepSeek để tạo web, không cần biết code

### 5. Affiliate Marketing
- **Giới thiệu khóa học**: Đăng ký affiliate của các nền tảng dạy code
- **Bán theme/template**: Đóng gói 4 website này thành template bán trên ThemeForest, Gumroad

## 🎯 Chiến lược tìm khách hàng đầu tiên

### Bước 1: Xây dựng uy tín (Tuần 1)
- Deploy portfolio của bạn lên Netlify → có link .netlify.app
- Deploy 3 demo lên Netlify → có 3 link demo
- Tạo Facebook page "Web giá rẻ cho shop nhỏ"
- Đăng bài: "Mình làm web cho quán cafe, shop thời trang, spa. Ai cần inbox nhé"

### Bước 2: Tiếp cận khách hàng (Tuần 2)
- **Cách "đi phố"**: Chọn 1 con đường có nhiều shop nhỏ
  - Vào quán cafe → "Em thấy quán đông khách quá, có web đặt bàn online chưa ạ?"
  - Vào tiệm nail → "Chị có muốn làm web đặt lịch online không? Khách tự đặt lịch 24/7"
  - Vào shop quần áo → "Anh có web bán hàng chưa? Em làm web bán hàng online giá rẻ"
- **Cách online**: 
  - Vào group Facebook "Đồng Nai mua bán", "Sài Gòn kinh doanh"
  - Tìm bài "Cần tìm người làm web" → inbox tư vấn
  - Đăng bài "Tặng 3 website miễn phí cho shop mới mở" → tạo lead

### Bước 3: Chốt sale (Tuần 3)
- Demo trực tiếp: Mở 3 website mẫu cho khách xem
- Bảng giá:
  - Gói Cơ bản: 3 triệu (1 trang, 5 ảnh, form liên hệ)
  - Gói Nâng cao: 5 triệu (5 trang, gallery, blog)
  - Gói Cao cấp: 10 triệu (full tính năng, SEO, 1 năm bảo trì)
- Khách đồng ý → Lấy thông tin, dùng AI tạo web trong 1 ngày
- Deploy lên Netlify → giao cho khách

### Bước 4: Mở rộng (Tháng 2+)
- Khách hàng cũ giới thiệu → giảm 10% hoa hồng
- Làm thêm các mẫu: web nhà hàng, web bất động sản, web du lịch
- Tuyển cộng tác viên bán hàng → chia 30% hoa hồng

## 📞 Liên hệ

- Zalo/Phone: [Số điện thoại của bạn]
- Email: [Email của bạn]
- Facebook: [Facebook của bạn]

## 📝 License

MIT