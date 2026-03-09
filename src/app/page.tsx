import Link from "next/link";
import { getAssets } from "@/app/actions"; 

export const dynamic = "force-dynamic"; 

export default async function DashboardPage() {
  // Gọi Database lấy toàn bộ tài sản
  const assets = await getAssets();
  
  // Tự động đếm số lượng
  const total = assets.length;
  const ready = assets.filter(a => a.status === "Sẵn sàng").length;
  const inUse = assets.filter(a => a.status === "Đang sử dụng").length;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Tổng quan Hệ thống</h1>

      {/* THỐNG KÊ NHANH */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-blue-600">
          <h3 className="text-slate-500 font-semibold text-xs tracking-wider mb-2 uppercase">Tổng tài sản</h3>
          <p className="text-3xl font-bold text-slate-800 mt-1">{total}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-emerald-500">
          <h3 className="text-slate-500 font-semibold text-xs tracking-wider mb-2 uppercase">Sẵn sàng (Tại kho)</h3>
          <p className="text-3xl font-bold text-emerald-600 mt-1">{ready}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-orange-500">
          <h3 className="text-slate-500 font-semibold text-xs tracking-wider mb-2 uppercase">Đang đi thực địa</h3>
          <p className="text-3xl font-bold text-orange-600 mt-1">{inUse}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LỐI TẮT NHANH */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-base font-bold text-slate-800 mb-4 border-b pb-2">Lối tắt công cụ</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/assets" className="p-5 bg-slate-50 rounded-xl border hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition text-center group">
              <span className="block text-3xl mb-2 group-hover:scale-110 transition-transform">📷</span>
              <span className="font-semibold text-sm text-slate-700 group-hover:text-blue-700">Kho Thiết bị</span>
            </Link>
            <Link href="/borrowing" className="p-5 bg-slate-50 rounded-xl border hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition text-center group">
              <span className="block text-3xl mb-2 group-hover:scale-110 transition-transform">🔄</span>
              <span className="font-semibold text-sm text-slate-700 group-hover:text-emerald-700">Luân chuyển</span>
            </Link>
          </div>
        </div>

        {/* HOẠT ĐỘNG GẦN ĐÂY */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-base font-bold text-slate-800 mb-4 border-b pb-2">Hoạt động gần đây (Mẫu)</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">T</div>
              <div>
                <p className="text-sm text-slate-700">Bạn đã thêm <span className="font-semibold text-blue-600">AudioMoth AM-01</span> vào hệ thống.</p>
                <p className="text-[11px] text-slate-400 mt-1">Vừa xong</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs shrink-0">P</div>
              <div>
                <p className="text-sm text-slate-700">Phượng mượn <span className="font-semibold text-orange-600">10 Bẫy ảnh</span> đi dự án Ngọc Linh.</p>
                <p className="text-[11px] text-slate-400 mt-1">2 giờ trước</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">N</div>
              <div>
                <p className="text-sm text-slate-700">Ngọc đã trả <span className="font-semibold text-emerald-600">GPS Garmin</span> về kho.</p>
                <p className="text-[11px] text-slate-400 mt-1">Hôm qua</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}