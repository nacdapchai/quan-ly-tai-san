import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FF Asset Management",
  description: "Hệ thống quản lý thiết bị thực địa Fauna & Flora",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden font-sans">
        
        {/* SIDEBAR (Bên trái) */}
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-2xl z-20 hidden md:flex">
          {/* LOGO AREA */}
          <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white mr-3 shadow-lg shadow-blue-600/20">
              FF
            </div>
            <span className="font-bold text-lg tracking-wide text-white">ASSETS</span>
          </div>

          {/* MENU NAVIGATION */}
          <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
            <p className="px-4 text-[10px] font-black tracking-widest text-slate-500 uppercase mb-2 mt-4">Quản lý chung</p>
            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition font-medium">
              <span>📊</span> Dashboard
            </a>
            <a href="/assets" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600/10 text-blue-400 font-bold border border-blue-600/20">
              <span>📷</span> Kho Thiết bị
            </a>
            <a href="/borrowing" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition font-medium">
              <span>🔄</span> Luân chuyển
            </a>

            <p className="px-4 text-[10px] font-black tracking-widest text-slate-500 uppercase mb-2 mt-6">Hệ thống</p>
            <a href="/reports" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition font-medium">
              <span>📈</span> Báo cáo
            </a>
            <a href="/users" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition font-medium">
              <span>👥</span> Thành viên
            </a>
            <a href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition font-medium">
              <span>⚙️</span> Cài đặt
            </a>
          </nav>

          {/* SIDEBAR FOOTER */}
          <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
            Phiên bản 2.0 (Nội bộ)
          </div>
        </aside>

        {/* KHU VỰC CHÍNH (Bên phải) */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          
          {/* TOPBAR (Thanh trên cùng) */}
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
            {/* Breadcrumbs / Tìm kiếm toàn cục */}
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <span className="text-blue-600">Hệ thống</span>
              <span>/</span>
              <span className="text-slate-800">Kho Thiết bị</span>
            </div>

            {/* User Profile & Notifications */}
            <div className="flex items-center gap-5">
              <button className="text-slate-400 hover:text-slate-600 relative transition">
                <span>🔔</span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              
              <div className="flex items-center gap-3 pl-5 border-l border-slate-200 cursor-pointer">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-slate-700 leading-tight">Thien</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Quản trị viên</p>
                </div>
                <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center font-bold shadow-md">
                  T
                </div>
              </div>
            </div>
          </header>

          {/* CONTENT AREA (Nội dung các trang sẽ nhúng vào đây) */}
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
          
        </div>
      </body>
    </html>
  );
}