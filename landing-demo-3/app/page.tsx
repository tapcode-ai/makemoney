"use client";

import { useState } from "react";

export default function SpaPage() {
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const services = [
    { id: "massage", name: "Massage thư giãn", price: "350.000đ", time: "60 phút", icon: "💆" },
    { id: "facial", name: "Chăm sóc da mặt", price: "500.000đ", time: "75 phút", icon: "🧖" },
    { id: "body", name: "Tắm trắng toàn thân", price: "800.000đ", time: "90 phút", icon: "🛁" },
    { id: "nail", name: "Làm móng nghệ thuật", price: "250.000đ", time: "45 phút", icon: "💅" },
    { id: "hair", name: "Gội đầu dưỡng sinh", price: "200.000đ", time: "40 phút", icon: "💇" },
    { id: "hotstone", name: "Massage đá nóng", price: "600.000đ", time: "80 phút", icon: "🪨" },
  ];

  const timeSlots = [
    "08:00", "09:00", "10:00", "11:00",
    "13:00", "14:00", "15:00", "16:00", "17:00",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-green-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <span className="font-bold text-xl text-green-800">SERENA Spa</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-gray-700 hover:text-green-600">Dịch vụ</a>
            <a href="#booking" className="text-gray-700 hover:text-green-600">Đặt lịch</a>
            <a href="#about" className="text-gray-700 hover:text-green-600">Giới thiệu</a>
            <a href="#contact" className="text-gray-700 hover:text-green-600">Liên hệ</a>
          </nav>
          <a href="#booking" className="bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-green-500 transition-colors">
            Đặt lịch ngay
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-16 relative h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-emerald-800 to-teal-950">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 text-9xl">🌸</div>
          <div className="absolute bottom-20 right-20 text-7xl">✨</div>
        </div>
        <div className="relative text-center text-white px-4">
          <p className="text-green-300 uppercase tracking-widest mb-4">Nơi thư giãn đích thực</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">SERENA Spa</h1>
          <p className="text-xl text-green-200 mb-8 max-w-lg mx-auto">
            Dịch vụ chăm sóc sức khỏe và sắc đẹp cao cấp dành cho bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#booking" className="bg-green-500 text-white px-8 py-3 rounded-full font-medium hover:bg-green-400 transition-colors">
              Đặt lịch ngay
            </a>
            <a href="#services" className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              Xem dịch vụ
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Dịch vụ của chúng tôi</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Đa dạng dịch vụ chăm sóc sức khỏe và sắc đẹp
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                  selectedService === service.id
                    ? "border-green-500 bg-green-50 shadow-md"
                    : "border-gray-200 hover:border-green-300 hover:shadow-sm"
                }`}
                onClick={() => setSelectedService(service.id)}
              >
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{service.name}</h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-green-600 font-semibold">{service.price}</span>
                  <span className="text-gray-500">⏱ {service.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Đặt lịch hẹn</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Điền thông tin và chúng tôi sẽ liên hệ xác nhận lịch hẹn của bạn
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Họ tên</label>
                  <input type="text" placeholder="Nguyễn Văn A" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
                  <input type="tel" placeholder="090 123 4567" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" placeholder="email@example.com" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Chọn dịch vụ</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">-- Chọn dịch vụ --</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} - {s.price}</option>
                  ))}
                </select>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ngày hẹn</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Giờ hẹn</label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                          selectedTime === time
                            ? "bg-green-600 text-white border-green-600"
                            : "bg-white text-gray-700 border-gray-300 hover:border-green-400"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ghi chú</label>
                <textarea rows={3} placeholder="Yêu cầu đặc biệt (nếu có)" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
              <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-500 transition-colors text-lg">
                Xác nhận đặt lịch
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Về SERENA Spa</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                SERENA Spa là địa điểm chăm sóc sức khỏe và sắc đẹp hàng đầu tại TP.HCM,
                với đội ngũ chuyên viên giàu kinh nghiệm.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Chúng tôi cam kết mang đến trải nghiệm thư giãn tuyệt vời nhất với
                các liệu trình chăm sóc cao cấp, sản phẩm thiên nhiên an toàn.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-green-600">8+</div>
                  <div className="text-gray-600 text-sm">Năm hoạt động</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">30+</div>
                  <div className="text-gray-600 text-sm">Chuyên viên</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">20K+</div>
                  <div className="text-gray-600 text-sm">Khách hàng</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl p-8 h-80 flex items-center justify-center">
              <span className="text-8xl opacity-60">🌸</span>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Khách hàng nói gì</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Minh Anh", text: "Dịch vụ massage tuyệt vời, nhân viên rất chuyên nghiệp. Tôi sẽ quay lại!", stars: 5 },
              { name: "Thu Hà", text: "Chăm sóc da mặt siêu tốt, da mịn màng ngay sau lần đầu tiên.", stars: 5 },
              { name: "Hoàng Nam", text: "Không gian thư giãn, sạch sẽ. Rất đáng để trải nghiệm.", stars: 5 },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-yellow-400 mb-3">{'⭐'.repeat(t.stars)}</div>
                <p className="text-gray-700 mb-4 italic">"{t.text}"</p>
                <div className="font-semibold text-gray-900">- {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-green-900 text-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Liên hệ</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span>📍</span>
                  <span>789 Nguyễn Huệ, Quận 1, TP.HCM</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📞</span>
                  <span>090 888 7777</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>🕐</span>
                  <span>8:00 - 20:00 (T2 - CN)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📧</span>
                  <span>info@serenaspa.com</span>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <a href="#" className="bg-green-600 px-6 py-2.5 rounded-full font-medium hover:bg-green-500 transition-colors">Facebook</a>
                <a href="#" className="bg-green-600 px-6 py-2.5 rounded-full font-medium hover:bg-green-500 transition-colors">Instagram</a>
                <a href="#" className="bg-green-600 px-6 py-2.5 rounded-full font-medium hover:bg-green-500 transition-colors">Zalo</a>
              </div>
            </div>
            <div className="bg-green-800 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Giờ mở cửa</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Thứ 2 - Thứ 6</span>
                  <span className="text-green-300">08:00 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Thứ 7</span>
                  <span className="text-green-300">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Chủ nhật</span>
                  <span className="text-green-300">09:00 - 17:00</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-green-700">
                <p className="text-green-300 text-sm">Hotline đặt lịch</p>
                <p className="text-2xl font-bold">090 888 7777</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-green-950 text-gray-500 py-8 px-4 text-center">
        <p>© 2026 SERENA Spa. All rights reserved.</p>
      </footer>
    </div>
  );
}