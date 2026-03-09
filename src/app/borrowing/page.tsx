"use client";

import { useState, useEffect } from "react";
import { getAssets, updateAsset } from "@/app/actions";

export default function BorrowingPage() {
  const [assets, setAssets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"READY" | "IN_USE">("READY");

  // 1. STATE MỚI: LƯU TRỮ CÁC MÁY ĐƯỢC TÍCH CHỌN
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modal giờ đây nhận vào một MẢNG thiết bị thay vì 1 cái
  const [actionModal, setActionModal] = useState<{ type: "CHECKOUT" | "CHECKIN" | null, assets: any[] }>({ type: null, assets: [] });
  const [formData, setFormData] = useState({ assignedTo: "", project: "Ngọc Linh", location: "", notes: "" });

  const PROJECTS = ["Ngọc Linh", "Chư Mom Ray", "Pù Mát", "Trung Khánh", "Vân Long - Kim Bảng - Tam Chúc", "Khác"];

  useEffect(() => { fetchData(); }, []);
  
  // Tự động bỏ chọn các máy khi chuyển Tab
  useEffect(() => { setSelectedIds([]); }, [activeTab]);

  const fetchData = async () => {
    setIsLoading(true);
    const data = await getAssets();
    setAssets(data);
    setIsLoading(false);
  };

  const filteredAssets = assets.filter(asset => {
    const matchSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || asset.id.toLowerCase().includes(searchTerm.toLowerCase()) || asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = activeTab === "READY" ? asset.status === "Sẵn sàng" : asset.status === "Đang sử dụng";
    return matchSearch && matchStatus;
  });

  // 2. HÀM XỬ LÝ CHECKBOX
  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredAssets.length) setSelectedIds([]);
    else setSelectedIds(filteredAssets.map(a => a.id));
  };

  const handleOpenModal = (type: "CHECKOUT" | "CHECKIN", assetsToProcess: any[]) => {
    setActionModal({ type, assets: assetsToProcess });
    if (type === "CHECKOUT") {
      setFormData({ assignedTo: "", project: "Ngọc Linh", location: "", notes: "" });
    } else {
      setFormData({ assignedTo: "Kho", project: "Chưa phân bổ", location: "Kho văn phòng", notes: "Thu hồi thiết bị về kho" });
    }
  };

  // 3. XỬ LÝ CẬP NHẬT 100+ MÁY CÙNG LÚC
  const handleSubmit = async () => {
    if (actionModal.type === "CHECKOUT" && !formData.assignedTo) return alert("Vui lòng nhập tên người mượn!");

    setIsSubmitting(true);
    
    // Vòng lặp bắn dữ liệu song song (Cực nhanh)
    await Promise.all(actionModal.assets.map(asset => {
      const updatedData = {
        ...asset,
        status: actionModal.type === "CHECKOUT" ? "Đang sử dụng" : "Sẵn sàng",
        assignedTo: actionModal.type === "CHECKOUT" ? formData.assignedTo : "Kho",
        project: actionModal.type === "CHECKOUT" ? formData.project : "Chưa phân bổ",
        location: actionModal.type === "CHECKOUT" ? formData.location : "Kho văn phòng",
        notes: formData.notes
      };
      return updateAsset(asset.id, updatedData);
    }));

    setActionModal({ type: null, assets: [] });
    setSelectedIds([]); // Xóa lựa chọn sau khi xong
    setIsSubmitting(false);
    fetchData();
  };

  return (
    <div className="p-8 pb-32">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Luân chuyển Thiết bị</h1>

      <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg w-full md:w-auto">
          <button onClick={() => setActiveTab("READY")} className={`px-6 py-2 rounded-md font-bold text-sm transition ${activeTab === "READY" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            Sẵn sàng xuất kho
          </button>
          <button onClick={() => setActiveTab("IN_USE")} className={`px-6 py-2 rounded-md font-bold text-sm transition ${activeTab === "IN_USE" ? "bg-white text-orange-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            Đang đi thực địa
          </button>
        </div>
        <input 
          type="text" placeholder="🔍 Tìm nhanh thiết bị..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-64 border p-2 rounded-lg bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 text-sm mr-2"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 font-bold border-b">
            <tr>
              {/* CỘT CHECKBOX TẤT CẢ */}
              <th className="px-5 py-4 w-12 text-center">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  checked={filteredAssets.length > 0 && selectedIds.length === filteredAssets.length}
                  onChange={toggleSelectAll}
                />
              </th>
              <th className="px-5 py-4">Mã số</th>
              <th className="px-5 py-4">Tên thiết bị</th>
              <th className="px-5 py-4">{activeTab === "READY" ? "Vị trí hiện tại" : "Người đang giữ"}</th>
              <th className="px-5 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredAssets.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-8 text-slate-500">Không có thiết bị nào.</td></tr>
            ) : (
              filteredAssets.map((asset) => (
                <tr key={asset.id} className={`hover:bg-slate-50 transition ${selectedIds.includes(asset.id) ? "bg-blue-50/50" : ""}`}>
                  {/* CHECKBOX TỪNG DÒNG */}
                  <td className="px-5 py-4 text-center">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      checked={selectedIds.includes(asset.id)}
                      onChange={() => toggleSelect(asset.id)}
                    />
                  </td>
                  <td className="px-5 py-4 font-bold text-blue-600 font-mono">{asset.id}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{asset.name} <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px]">{asset.category}</span></td>
                  <td className="px-5 py-4 text-slate-600">
                    {activeTab === "READY" ? "Kho văn phòng" : <span className="font-bold text-orange-600">👤 {asset.assignedTo} ({asset.project})</span>}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => handleOpenModal(activeTab === "READY" ? "CHECKOUT" : "CHECKIN", [asset])} className="text-slate-400 hover:text-blue-600 font-bold text-xs transition">
                      {activeTab === "READY" ? "Xuất lẻ" : "Thu lẻ"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 4. THANH CÔNG CỤ NỔI KHI CHỌN NHIỀU THIẾT BỊ */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-6 z-40 animate-bounce-short border border-slate-700">
          <div className="font-bold text-sm">
            Đã chọn <span className="text-blue-400 text-lg mx-1">{selectedIds.length}</span> thiết bị
          </div>
          <div className="w-px h-6 bg-slate-700"></div>
          <button 
            onClick={() => handleOpenModal(activeTab === "READY" ? "CHECKOUT" : "CHECKIN", filteredAssets.filter(a => selectedIds.includes(a.id)))}
            className={`px-6 py-2 rounded-xl font-bold shadow-md transition ${activeTab === "READY" ? "bg-blue-600 hover:bg-blue-500" : "bg-emerald-600 hover:bg-emerald-500"}`}
          >
            {activeTab === "READY" ? "Xuất kho hàng loạt ➔" : "⮑ Thu hồi hàng loạt"}
          </button>
        </div>
      )}

      {/* MODAL MƯỢN / TRẢ */}
      {actionModal.type && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl shadow-2xl w-full max-w-md">
            <h2 className={`text-xl font-black mb-1 ${actionModal.type === "CHECKOUT" ? "text-blue-600" : "text-emerald-600"}`}>
              {actionModal.type === "CHECKOUT" ? "Xuất Kho Hàng Loạt" : "Thu Hồi Hàng Loạt"}
            </h2>
            <p className="text-sm font-bold text-slate-500 mb-6 border-b pb-3">
              Đang thao tác với <span className="text-slate-800">{actionModal.assets.length} thiết bị</span>
            </p>
            
            <div className="space-y-4">
              {actionModal.type === "CHECKOUT" && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">NGƯỜI NHẬN BÀN GIAO *</label>
                    <input value={formData.assignedTo} onChange={e => setFormData({...formData, assignedTo: e.target.value})} className="w-full border-2 border-slate-200 p-3 rounded-xl focus:border-blue-500 outline-none font-medium" placeholder="VD: Ngọc, Công Anh..." autoFocus />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">DỰ ÁN TRIỂN KHAI</label>
                    <select value={formData.project} onChange={e => setFormData({...formData, project: e.target.value})} className="w-full border-2 border-slate-200 p-3 rounded-xl font-medium outline-none">
                      {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </>
              )}
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">GHI CHÚ CHUNG</label>
                <textarea value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full border-2 border-slate-200 p-3 rounded-xl font-medium outline-none" rows={2} placeholder="Nhập ghi chú chung cho tất cả..."></textarea>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button disabled={isSubmitting} onClick={() => setActionModal({ type: null, assets: [] })} className="text-slate-500 px-5 py-2 hover:bg-slate-100 rounded-xl font-bold">Hủy</button>
              <button disabled={isSubmitting} onClick={handleSubmit} className={`px-8 py-3 rounded-xl font-black text-white shadow-lg transition flex items-center gap-2 ${actionModal.type === "CHECKOUT" ? "bg-blue-600 hover:bg-blue-700" : "bg-emerald-600 hover:bg-emerald-700"} ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}>
                {isSubmitting ? "Đang xử lý..." : "Xác nhận"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}