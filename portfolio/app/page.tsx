"use client";

import { useState } from "react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"services" | "portfolio" | "pricing">("services");

  return (
    <div className="min-h-screen bg-white">
      {/* ===== HEADER / NAV ===== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container-custom flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="font-bold text-xl text-gray-900">WebDev Studio</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-primary-600 transition-colors">
              Dịch vụ
            </a>
            <a href="#portfolio" className="text-gray-600 hover:text-primary-600 transition-colors">
              Mẫu web
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-primary-600 transition-colors">
              Bảng giá
            </a>
            <a href="#contact" className="text-gray-600 hover:text-primary-600 transition-colors">
              Liên hệ
            </a>
          </nav>
          <a
            href="#contact"
            className="bg-primary-600 text-white px-5 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
          >
            Báo giá ngay
          </a>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container-custom text-center">
          <div className="inline-block bg-primary-50 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            🚀 Dùng AI để thiết kế web nhanh gấp 10 lần
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Thiết kế website{" "}
            <span className="text-primary-600">chuyên nghiệp</span>
            <br />
            với giá cả{" "}
            <span className="text-primary-600">cạnh tranh</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Tôi nhận thiết kế landing page, web bán hàng, web giới thiệu doanh nghiệp.
            Chuẩn SEO, responsive, hiện đại. Bảo hành trọn đời.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-primary-600 text-white px-8 py-3.5 rounded-lg hover:bg-primary-700 transition-colors text-lg font-medium"
            >
              📞 Nhận báo giá miễn phí
            </a>
            <a
              href="#portfolio"
              className="border-2 border-gray-300 text-gray-700 px-8 py-3.5 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors text-lg font-medium"
            >
              👁 Xem mẫu web
            </a>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50+", label: "Dự án đã hoàn thành" },
              { number: "30+", label: "Khách hàng hài lòng" },
              { number: "2 giờ", label: "Thời gian hoàn thành LP" },
              { number: "99%", label: "Đúng hẹn" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-primary-600">{stat.number}</div>
                <div className="text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Dịch vụ của tôi
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Tôi sử dụng AI để thiết kế web nhanh, đẹp, giá rẻ hơn so với mặt bằng chung
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Landing Page",
                desc: "Web 1 trang, giới thiệu sản phẩm/dịch vụ. Chuẩn SEO, tốc độ cao.",
                price: "Từ 3.000.000đ",
              },
              {
                icon: "🏪",
                title: "Web bán hàng",
                desc: "Web bán hàng online, quản lý sản phẩm, đơn hàng, thanh toán.",
                price: "Từ 5.000.000đ",
              },
              {
                icon: "🏢",
                title: "Web doanh nghiệp",
                desc: "Web giới thiệu công ty, dịch vụ, tin tức, liên hệ.",
                price: "Từ 4.000.000đ",
              },
              {
                icon: "📱",
                title: "Web đặt lịch",
                desc: "Hệ thống đặt lịch online cho spa, salon, clinic.",
                price: "Từ 7.000.000đ",
              },
              {
                icon: "📊",
                title: "Dashboard / CRM",
                desc: "Hệ thống quản lý khách hàng, báo cáo, thống kê.",
                price: "Từ 10.000.000đ",
              },
              {
                icon: "🤖",
                title: "AI Chatbot",
                desc: "Chatbot tư vấn tự động 24/7 tích hợp vào web.",
                price: "Từ 5.000.000đ",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-primary-200 transition-all"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <div className="text-primary-600 font-bold text-lg">{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO / DEMO ===== */}
      <section id="portfolio" className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Mẫu web demo
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Xem trước các mẫu web tôi đã thiết kế. Bạn có thể yêu cầu chỉnh sửa theo ý muốn.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-10">
            {[
              { key: "services" as const, label: "Web giới thiệu" },
              { key: "portfolio" as const, label: "Web bán hàng" },
              { key: "pricing" as const, label: "Web đặt lịch" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? "bg-primary-600 text-white"
                    : "bg-white text-gray-600 border border-gray-300 hover:border-primary-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Demo cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Quán Cafe",
                desc: "Web giới thiệu quán cafe, menu, địa chỉ, hình ảnh",
                color: "from-amber-500 to-orange-600",
                features: ["Menu online", "Google Maps", "Hình ảnh thực tế", "Form đặt bàn"],
              },
              {
                title: "Spa & Beauty",
                desc: "Web giới thiệu dịch vụ spa, đặt lịch online",
                color: "from-pink-500 to-rose-600",
                features: ["Dịch vụ & giá", "Đặt lịch online", "Bảng giá", "Tư vấn viên"],
              },
              {
                title: "Bất động sản",
                desc: "Web giới thiệu dự án, căn hộ, liên hệ tư vấn",
                color: "from-emerald-500 to-teal-600",
                features: ["Dự án & căn hộ", "360° view", "Tính toán vay", "Tư vấn trực tiếp"],
              },
            ].map((demo) => (
              <div
                key={demo.title}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div
                  className={`h-48 bg-gradient-to-br ${demo.color} flex items-center justify-center`}
                >
                  <span className="text-white text-6xl opacity-50">🖥</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{demo.title}</h3>
                  <p className="text-gray-600 mb-4">{demo.desc}</p>
                  <ul className="space-y-2 mb-4">
                    {demo.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="text-green-500">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                    Yêu cầu báo giá
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Bảng giá
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Giá cả minh bạch, không phát sinh. Bảo hành trọn đời.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Cơ bản",
                price: "3.000.000đ",
                desc: "Phù hợp cho cá nhân, shop nhỏ",
                features: [
                  "1 trang (Landing page)",
                  "Responsive mobile",
                  "Chuẩn SEO cơ bản",
                  "Form liên hệ",
                  "Hosting 1 năm",
                  "Bảo hành 3 tháng",
                ],
                popular: false,
              },
              {
                name: "Tiêu chuẩn",
                price: "7.000.000đ",
                desc: "Phù hợp cho doanh nghiệp nhỏ",
                features: [
                  "5 trang",
                  "Responsive mobile",
                  "SEO nâng cao",
                  "Admin quản lý nội dung",
                  "Hosting 1 năm",
                  "Bảo hành 6 tháng",
                  "Tên miền .com.vn",
                  "Google Analytics",
                ],
                popular: true,
              },
              {
                name: "Cao cấp",
                price: "15.000.000đ",
                desc: "Phù hợp cho doanh nghiệp lớn",
                features: [
                  "Không giới hạn trang",
                  "Responsive mobile",
                  "SEO chuyên sâu",
                  "Admin quản lý nội dung",
                  "Hosting 2 năm",
                  "Bảo hành 12 tháng",
                  "Tên miền .com",
                  "Google Analytics + Search Console",
                  "Tích hợp thanh toán",
                  "Tối ưu tốc độ",
                ],
                popular: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-white border-2 rounded-xl p-8 ${
                  plan.popular ? "border-primary-500 shadow-lg" : "border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Phổ biến nhất
                  </div>
                )}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-primary-600 mb-2">{plan.price}</div>
                <p className="text-gray-600 text-sm mb-6">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-500 mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    plan.popular
                      ? "bg-primary-600 text-white hover:bg-primary-700"
                      : "border-2 border-primary-600 text-primary-600 hover:bg-primary-50"
                  }`}
                >
                  Chọn gói {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY ME ===== */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Tại sao chọn tôi?
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: "⚡", title: "Siêu tốc", desc: "Hoàn thành landing page trong 2-4 giờ" },
              { icon: "🤖", title: "AI hỗ trợ", desc: "Dùng AI để thiết kế nhanh, đẹp, chuẩn" },
              { icon: "💰", title: "Giá cạnh tranh", desc: "Rẻ hơn 30-50% so với mặt bằng chung" },
              { icon: "🔧", title: "Bảo hành", desc: "Hỗ trợ chỉnh sửa miễn phí trọn đời" },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container-custom max-w-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Liên hệ ngay
            </h2>
            <p className="text-gray-600">
              Để lại thông tin, tôi sẽ báo giá trong vòng 30 phút
            </p>
          </div>

          <form className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Nguyễn Văn A"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Số điện thoại *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="090 123 4567"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bạn cần làm web gì? *
              </label>
              <select
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">-- Chọn loại web --</option>
                <option value="landing">Landing Page (Web 1 trang)</option>
                <option value="ban-hang">Web bán hàng</option>
                <option value="doanh-nghiep">Web doanh nghiệp</option>
                <option value="dat-lich">Web đặt lịch</option>
                <option value="khac">Khác</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mô tả yêu cầu
              </label>
              <textarea
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Bạn muốn web có những gì? Màu sắc, phong cách, tính năng..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white py-3.5 rounded-lg hover:bg-primary-700 transition-colors text-lg font-medium"
            >
              🚀 Gửi yêu cầu báo giá
            </button>
          </form>

          <div className="mt-10 text-center text-gray-600">
            <p>Hoặc liên hệ trực tiếp:</p>
            <p className="font-medium text-gray-900 mt-2">📞 090 123 4567</p>
            <p className="text-gray-900">📧 contact@webdevstudio.com</p>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4 sm:px-6 lg:px-8">
        <div className="container-custom text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="font-bold text-xl text-white">WebDev Studio</span>
          </div>
          <p className="mb-4">
            Thiết kế website chuyên nghiệp - Nhanh - Đẹp - Giá rẻ
          </p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="hover:text-white transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Zalo
            </a>
            <a href="#" className="hover:text-white transition-colors">
              TikTok
            </a>
          </div>
          <div className="border-t border-gray-800 pt-6 text-sm">
            © 2026 WebDev Studio. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}