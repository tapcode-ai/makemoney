"use client";

export default function FashionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💎</span>
            <span className="font-bold text-xl text-pink-800">LUXE Fashion</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#new" className="text-gray-700 hover:text-pink-600">Bộ sưu tập</a>
            <a href="#products" className="text-gray-700 hover:text-pink-600">Sản phẩm</a>
            <a href="#about" className="text-gray-700 hover:text-pink-600">Về chúng tôi</a>
            <a href="#contact" className="text-gray-700 hover:text-pink-600">Liên hệ</a>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-xl cursor-pointer">🔍</span>
            <span className="text-xl cursor-pointer">🛒</span>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-16 relative h-screen flex items-center justify-center bg-gradient-to-br from-pink-900 via-pink-800 to-rose-950">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 text-9xl">💎</div>
          <div className="absolute bottom-20 right-20 text-7xl">✨</div>
        </div>
        <div className="relative text-center text-white px-4">
          <p className="text-pink-300 uppercase tracking-widest mb-4">Bộ sưu tập Thu Đông 2026</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">ELEGANCE</h1>
          <p className="text-xl text-pink-200 mb-8 max-w-lg mx-auto">
            Khám phá phong cách thời trang đẳng cấp dành riêng cho bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#products" className="bg-pink-500 text-white px-8 py-3 rounded-full font-medium hover:bg-pink-400 transition-colors">
              Mua ngay
            </a>
            <a href="#new" className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              Xem bộ sưu tập
            </a>
          </div>
        </div>
      </section>

      {/* NEW COLLECTION */}
      <section id="new" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bộ sưu tập mới</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Những thiết kế mới nhất từ các nhà thiết kế hàng đầu
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Thu Đông 2026", items: "24 sản phẩm", color: "from-pink-200 to-pink-300", icon: "🧥" },
              { name: "Dạ hội", items: "18 sản phẩm", color: "from-purple-200 to-pink-200", icon: "👗" },
              { name: "Công sở", items: "32 sản phẩm", color: "from-blue-200 to-pink-200", icon: "👔" },
            ].map((col) => (
              <div key={col.name} className={`bg-gradient-to-br ${col.color} rounded-2xl p-8 text-center hover:shadow-lg transition-shadow cursor-pointer`}>
                <div className="text-5xl mb-4">{col.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{col.name}</h3>
                <p className="text-gray-700">{col.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-20 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Sản phẩm nổi bật</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Những món đồ được yêu thích nhất trong mùa này
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Đầm dạ hội", price: "2.500.000đ", oldPrice: "3.200.000đ", icon: "👗" },
              { name: "Áo blazer", price: "1.800.000đ", oldPrice: "2.400.000đ", icon: "🧥" },
              { name: "Túi xách da", price: "3.200.000đ", oldPrice: "4.000.000đ", icon: "👜" },
              { name: "Giày cao gót", price: "1.500.000đ", oldPrice: "2.000.000đ", icon: "👠" },
            ].map((product) => (
              <div key={product.name} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-br from-pink-100 to-pink-200 h-48 flex items-center justify-center">
                  <span className="text-6xl">{product.icon}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-pink-600 font-bold">{product.price}</span>
                    <span className="text-gray-400 text-sm line-through">{product.oldPrice}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                  </div>
                  <button className="w-full mt-3 bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition-colors text-sm">
                    Thêm vào giỏ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-8 h-80 flex items-center justify-center">
              <span className="text-8xl opacity-60">💎</span>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Về LUXE Fashion</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                LUXE Fashion là thương hiệu thời trang cao cấp, mang đến những sản phẩm
                chất lượng nhất cho khách hàng Việt Nam.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Chúng tôi hợp tác với các nhà thiết kế hàng đầu để tạo ra những bộ sưu tập
                độc đáo, kết hợp giữa phong cách hiện đại và nét đẹp truyền thống.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-pink-600">10+</div>
                  <div className="text-gray-600 text-sm">Năm thương hiệu</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-pink-600">500+</div>
                  <div className="text-gray-600 text-sm">Mẫu thiết kế</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-pink-600">50K+</div>
                  <div className="text-gray-600 text-sm">Khách hàng</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-gray-900 text-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Liên hệ</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span>📍</span>
                  <span>456 Lê Lợi, Quận 1, TP.HCM</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📞</span>
                  <span>090 987 6543</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>🕐</span>
                  <span>9:00 - 21:00 (T2 - CN)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📧</span>
                  <span>info@luxefashion.com</span>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <a href="#" className="bg-pink-600 px-6 py-2.5 rounded-full font-medium hover:bg-pink-500 transition-colors">Facebook</a>
                <a href="#" className="bg-pink-600 px-6 py-2.5 rounded-full font-medium hover:bg-pink-500 transition-colors">Instagram</a>
                <a href="#" className="bg-pink-600 px-6 py-2.5 rounded-full font-medium hover:bg-pink-500 transition-colors">TikTok</a>
              </div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Đăng ký nhận tin</h3>
              <p className="text-gray-400 mb-4">Nhận thông tin về bộ sưu tập mới và ưu đãi đặc biệt</p>
              <form className="space-y-4">
                <input type="text" placeholder="Họ tên" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500" />
                <input type="email" placeholder="Email" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500" />
                <button type="submit" className="w-full bg-pink-600 text-white font-bold py-3 rounded-lg hover:bg-pink-500 transition-colors">
                  Đăng ký ngay
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-500 py-8 px-4 text-center">
        <p>© 2026 LUXE Fashion. All rights reserved.</p>
      </footer>
    </div>
  );
}