"use client";

export default function CafePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☕</span>
            <span className="font-bold text-xl text-amber-900">Cafe Highlands</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-amber-800 hover:text-amber-600">Giới thiệu</a>
            <a href="#menu" className="text-amber-800 hover:text-amber-600">Menu</a>
            <a href="#space" className="text-amber-800 hover:text-amber-600">Không gian</a>
            <a href="#contact" className="text-amber-800 hover:text-amber-600">Liên hệ</a>
          </nav>
          <a href="#contact" className="bg-amber-700 text-white px-5 py-2 rounded-full hover:bg-amber-800 transition-colors text-sm">
            Đặt bàn ngay
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-24 relative h-screen flex items-center justify-center bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 text-8xl">☕</div>
          <div className="absolute bottom-20 right-20 text-6xl">🌿</div>
          <div className="absolute top-1/3 right-1/4 text-5xl">✨</div>
        </div>
        <div className="relative text-center text-white px-4">
          <div className="text-6xl mb-6">☕</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Cafe Highlands</h1>
          <p className="text-xl md:text-2xl text-amber-200 mb-8 max-w-xl mx-auto">
            Nơi hương vị cà phê sạch gặp gỡ không gian yên bình
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu" className="bg-amber-500 text-amber-900 px-8 py-3 rounded-full font-medium hover:bg-amber-400 transition-colors">
              Xem menu
            </a>
            <a href="#contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              Đặt bàn
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-6xl mb-4">🌿</div>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                Câu chuyện của chúng tôi
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Cafe Highlands được thành lập với niềm đam mê cà phê sạch và mong muốn
                tạo ra một không gian thư giãn giữa lòng thành phố.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Chúng tôi chọn lọc từng hạt cà phê từ những vùng nguyên liệu tốt nhất
                Việt Nam, kết hợp với phương pháp rang xay thủ công để mang đến
                những tách cà phê đậm đà hương vị nhất.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-amber-700">5+</div>
                  <div className="text-gray-600 text-sm">Năm kinh nghiệm</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-700">50+</div>
                  <div className="text-gray-600 text-sm">Món đặc sắc</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-700">10K+</div>
                  <div className="text-gray-600 text-sm">Khách hài lòng</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl p-8 h-80 flex items-center justify-center">
              <span className="text-8xl opacity-60">🏔️</span>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-20 bg-amber-50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">Menu của chúng tôi</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Từ cà phê truyền thống đến đồ uống hiện đại, tất cả đều được pha chế tỉ mỉ
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Cà phê đen", price: "25.000đ", desc: "Cà phê nguyên chất, đậm đà", icon: "☕" },
              { name: "Cà phê sữa", price: "30.000đ", desc: "Cà phê sữa đặc, béo ngậy", icon: "🥛" },
              { name: "Bạc xỉu", price: "28.000đ", desc: "Sữa nhiều, cà phê ít, dịu nhẹ", icon: "🤍" },
              { name: "Matcha latte", price: "35.000đ", desc: "Matcha Nhật Bản, sữa tươi", icon: "🍵" },
              { name: "Sinh tố bơ", price: "32.000đ", desc: "Bơ tươi xay, sữa đặc", icon: "🥑" },
              { name: "Nước cam ép", price: "25.000đ", desc: "Cam tươi nguyên chất", icon: "🍊" },
            ].map((item) => (
              <div key={item.name} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-amber-100">
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-amber-900">{item.name}</h3>
                  <span className="text-amber-700 font-bold">{item.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPACE */}
      <section id="space" className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">Không gian quán</h2>
          <p className="text-gray-600 max-w-lg mx-auto mb-10">
            Thiết kế ấm cúng, nhiều cây xanh, phù hợp cho làm việc và thư giãn
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: "Tầng 1 - Không gian chung", icon: "🛋️" },
              { label: "Tầng 2 - Góc làm việc", icon: "💻" },
              { label: "Sân vườn - Ngoài trời", icon: "🌴" },
            ].map((space) => (
              <div key={space.label} className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl p-8 h-48 flex flex-col items-center justify-center">
                <span className="text-5xl mb-3">{space.icon}</span>
                <span className="text-amber-900 font-medium">{space.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-amber-900 text-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Liên hệ & Đặt bàn</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span>📍</span>
                  <span>123 Nguyễn Huệ, Quận 1, TP.HCM</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📞</span>
                  <span>090 123 4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>🕐</span>
                  <span>7:00 - 22:00 (T2 - CN)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📧</span>
                  <span>info@cafehighlands.com</span>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <a href="#" className="bg-amber-600 px-6 py-2.5 rounded-full font-medium hover:bg-amber-500 transition-colors">Facebook</a>
                <a href="#" className="bg-amber-600 px-6 py-2.5 rounded-full font-medium hover:bg-amber-500 transition-colors">Instagram</a>
              </div>
            </div>
            <div className="bg-amber-800 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Đặt bàn nhanh</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Họ tên" className="w-full bg-amber-700/50 border border-amber-600 rounded-lg px-4 py-3 text-white placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                <input type="tel" placeholder="Số điện thoại" className="w-full bg-amber-700/50 border border-amber-600 rounded-lg px-4 py-3 text-white placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" className="w-full bg-amber-700/50 border border-amber-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400" />
                  <input type="time" className="w-full bg-amber-700/50 border border-amber-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400" />
                </div>
                <input type="number" placeholder="Số người" className="w-full bg-amber-700/50 border border-amber-600 rounded-lg px-4 py-3 text-white placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                <button type="submit" className="w-full bg-amber-500 text-amber-900 font-bold py-3 rounded-lg hover:bg-amber-400 transition-colors">
                  Đặt bàn ngay
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-amber-950 text-amber-400 py-8 px-4 text-center">
        <p>© 2026 Cafe Highlands. All rights reserved.</p>
      </footer>
    </div>
  );
}