"use client";

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { getAssets, createAsset, deleteAsset, updateAsset, getAssetHistory } from "@/app/actions";

export default function AssetsPage() {
  const [assets, setAssets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // STATE CHO BỘ LỌC NÂNG CAO
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("Tất cả");
  const [filterProject, setFilterProject] = useState("Tất cả");
  const [filterStatus, setFilterStatus] = useState("Tất cả");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [currentHistory, setCurrentHistory] = useState<any[]>([]);
  const [selectedAssetName, setSelectedAssetName] = useState("");
  // KHAI BÁO BIẾN CHO MODAL QR OFFLINE
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [selectedQrData, setSelectedQrData] = useState("");

  const [formData, setFormData] = useState({
    id: "", name: "", category: "AudioMoth", status: "Sẵn sàng", 
    assignedTo: "Kho", location: "", project: "Chưa phân bổ", 
    purchaseDate: "", warrantyExpiry: "", notes: ""
  });

  const CATEGORIES = ["AudioMoth", "Bẫy ảnh (Camera Trap)", "GPS", "Ống nhòm", "Pin/Thẻ nhớ", "Khác"];
  const PROJECTS = ["Chưa phân bổ", "Ngọc Linh", "Chư Mom Ray", "Pù Mát", "Trung Khánh", "Vân Long - Kim Bảng - Tam Chúc", "Khác"];

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setIsLoading(true);
    const data = await getAssets();
    setAssets(data);
    setIsLoading(false);
  };

  // LOGIC LỌC NÂNG CAO
  const filteredAssets = assets.filter((asset) => {
    const matchSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || asset.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = filterCategory === "Tất cả" || asset.category === filterCategory;
    const matchProj = filterProject === "Tất cả" || asset.project === filterProject;
    const matchStat = filterStatus === "Tất cả" || asset.status === filterStatus;
    return matchSearch && matchCat && matchProj && matchStat;
  });

  const handleEdit = (asset: any) => {
    setEditingId(asset.id);
    setFormData({ 
      id: asset.id, name: asset.name, category: asset.category || "Khác", status: asset.status,
      assignedTo: asset.assignedTo || "Kho", location: asset.location || "", 
      project: asset.project || "Chưa phân bổ", purchaseDate: asset.purchaseDate || "", 
      warrantyExpiry: asset.warrantyExpiry || "", notes: asset.notes || ""
    });
    setIsModalOpen(true);
  };

  const handleViewHistory = async (asset: any) => {
    setSelectedAssetName(`${asset.id} - ${asset.name}`);
    const historyData = await getAssetHistory(asset.id);
    setCurrentHistory(historyData);
    setIsHistoryModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.id || !formData.name) return alert("Thiếu Mã hoặc Tên thiết bị!");
    if (editingId) await updateAsset(editingId, formData);
    else await createAsset(formData);
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ id: "", name: "", category: "AudioMoth", status: "Sẵn sàng", assignedTo: "Kho", location: "", project: "Chưa phân bổ", purchaseDate: "", warrantyExpiry: "", notes: "" });
    fetchData();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Quản lý Tài sản Dự án</h1>

      {/* THANH BỘ LỌC NÂNG CAO */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-wrap items-center gap-4">
        <input 
          type="text" placeholder="🔍 Tìm kiếm nhanh..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 min-w-[200px] border p-2 rounded-lg bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="border p-2 rounded-lg bg-slate-50 font-medium text-slate-600 outline-none">
          <option value="Tất cả">Tất cả danh mục</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filterProject} onChange={e => setFilterProject(e.target.value)} className="border p-2 rounded-lg bg-slate-50 font-medium text-slate-600 outline-none">
          <option value="Tất cả">Tất cả dự án</option>
          {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border p-2 rounded-lg bg-slate-50 font-medium text-slate-600 outline-none">
          <option value="Tất cả">Tất cả trạng thái</option>
          <option value="Sẵn sàng">Sẵn sàng</option><option value="Đang sử dụng">Đang sử dụng</option><option value="Đang sửa chữa">Đang sửa chữa</option>
        </select>
        <button onClick={() => { setEditingId(null); setIsModalOpen(true); }} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md font-bold transition">
          + Đăng ký
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600 font-bold border-b">
            <tr>
              <th className="px-5 py-4">Thiết bị</th>
              <th className="px-5 py-4">Phân loại</th>
              <th className="px-5 py-4">Dự án</th>
              <th className="px-5 py-4">Trạng thái / Người giữ</th>
              <th className="px-5 py-4 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredAssets.map((asset) => (
              <tr key={asset.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-bold text-blue-600 font-mono">{asset.id}</p>
                  <p className="font-semibold text-slate-800">{asset.name}</p>
                  {(asset.purchaseDate || asset.warrantyExpiry) && (
                    <p className="text-[11px] text-slate-400 mt-1">
                      {asset.purchaseDate && `Mua: ${asset.purchaseDate} `} 
                      {asset.warrantyExpiry && `| BH: ${asset.warrantyExpiry}`}
                    </p>
                  )}
                </td>
                <td className="px-5 py-4"><span className="bg-slate-100 px-2 py-1 rounded text-slate-600 text-xs font-bold">{asset.category}</span></td>
                <td className="px-5 py-4 font-medium text-slate-700">{asset.project}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${asset.status === "Sẵn sàng" ? "bg-emerald-100 text-emerald-700" : asset.status === "Đang sử dụng" ? "bg-orange-100 text-orange-700" : "bg-red-100 text-red-700"}`}>
                      {asset.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">👤 {asset.assignedTo}</p>
                </td>
                <td className="px-5 py-4 text-center space-x-2">
                  <button onClick={() => handleViewHistory(asset)} className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-medium">Lịch sử</button>
                  <button 
  onClick={() => {
    // Tạo văn bản Offline ghép từ dữ liệu máy
    // Bạn thay thế dòng khai báo qrText cũ bằng đoạn này:
const qrText = `📋 THÔNG TIN THIẾT BỊ\n-------------------\nMã số: ${asset.id}\nTên máy: ${asset.name}\nPhân loại: ${asset.category}\nDự án: ${asset.project}\nNgười giữ: ${asset.assignedTo}`;
    setSelectedQrData(qrText);
    setIsQrModalOpen(true);
  }} 
  className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-medium"
>
  📷 QR
</button>
                  <button onClick={() => handleEdit(asset)} className="text-slate-400 hover:text-blue-600">✏️</button>
                  <button onClick={async () => { if(confirm("Xóa?")) { await deleteAsset(asset.id); fetchData(); } }} className="text-slate-400 hover:text-red-600">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL THÊM/SỬA MỞ RỘNG */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-3xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-black text-slate-800 mb-6">{editingId ? "Cập nhật thiết bị" : "Đăng ký thiết bị mới"}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Cột 1: Thông tin cơ bản */}
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl border">
                <h3 className="font-bold text-sm text-blue-600 mb-2 border-b pb-1">THÔNG TIN CƠ BẢN</h3>
                <div><label className="block text-[11px] font-bold text-slate-500 mb-1">MÃ TÀI SẢN *</label><input disabled={!!editingId} value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} className="w-full border p-2 rounded-lg bg-white" placeholder="VD: AM-01" /></div>
                <div><label className="block text-[11px] font-bold text-slate-500 mb-1">TÊN THIẾT BỊ *</label><input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border p-2 rounded-lg bg-white" placeholder="VD: AudioMoth v1.2.0" /></div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">DANH MỤC</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border p-2 rounded-lg bg-white">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Cột 2: Triển khai & Vòng đời */}
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl border">
                <h3 className="font-bold text-sm text-emerald-600 mb-2 border-b pb-1">QUẢN LÝ TRIỂN KHAI</h3>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">DỰ ÁN</label>
                  <select value={formData.project} onChange={e => setFormData({...formData, project: e.target.value})} className="w-full border p-2 rounded-lg bg-white">
                    {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">NGƯỜI GIỮ</label>
                    <input value={formData.assignedTo} onChange={e => setFormData({...formData, assignedTo: e.target.value})} className="w-full border p-2 rounded-lg bg-white" placeholder="VD: Ngọc..." />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">TRẠNG THÁI</label>
                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border p-2 rounded-lg bg-white">
                      <option>Sẵn sàng</option><option>Đang sử dụng</option><option>Đang sửa chữa</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Dòng dưới: Bảo hành & Ghi chú */}
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border mt-2">
                <div><label className="block text-[11px] font-bold text-slate-500 mb-1">NGÀY MUA</label><input type="date" value={formData.purchaseDate} onChange={e => setFormData({...formData, purchaseDate: e.target.value})} className="w-full border p-2 rounded-lg bg-white text-slate-600" /></div>
                <div><label className="block text-[11px] font-bold text-slate-500 mb-1">HẠN BẢO HÀNH</label><input type="date" value={formData.warrantyExpiry} onChange={e => setFormData({...formData, warrantyExpiry: e.target.value})} className="w-full border p-2 rounded-lg bg-white text-slate-600" /></div>
                <div><label className="block text-[11px] font-bold text-slate-500 mb-1">GHI CHÚ</label><input value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full border p-2 rounded-lg bg-white" placeholder="Tình trạng pin, xước xát..." /></div>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3 border-t pt-4">
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 px-6 py-2 hover:bg-slate-100 rounded-xl font-bold transition">Hủy</button>
              <button onClick={handleSave} className="bg-blue-600 text-white px-8 py-2 rounded-xl font-black hover:bg-blue-700 shadow-lg transition">Lưu Dữ Liệu</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL LỊCH SỬ (Giữ nguyên như cũ) */}
      {isHistoryModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col">
            <h2 className="text-xl font-bold mb-2">Nhật ký hoạt động</h2>
            <p className="text-sm text-blue-600 font-mono mb-4 pb-4 border-b">{selectedAssetName}</p>
            <div className="overflow-y-auto flex-1 pr-2 space-y-4">
              {currentHistory.length === 0 ? <p className="text-center text-gray-500 text-sm">Chưa có lịch sử.</p> : 
                currentHistory.map((hist) => (
                  <div key={hist.id} className="relative pl-6 border-l-2 border-blue-200 pb-2">
                    <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1 border-2 border-white"></div>
                    <p className="text-xs text-gray-400 font-bold mb-1">{new Date(hist.date).toLocaleString('vi-VN')}</p>
                    <p className="text-sm font-semibold text-gray-800">{hist.action} <span className="text-gray-500 font-normal">(bởi {hist.performedBy})</span></p>
                    <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded mt-1 border border-gray-100">{hist.notes}</p>
                  </div>
                ))
              }
            </div>
            <div className="mt-4 pt-4 border-t text-right">
              <button onClick={() => setIsHistoryModalOpen(false)} className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-bold hover:bg-gray-200">Đóng</button>
            </div>
          </div>
        </div>
      )}
      {/* MODAL MÃ QR OFFLINE */}
      {isQrModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center max-w-sm w-full">
            <h2 className="text-xl font-black text-slate-800 mb-2">Tem QR Thực địa</h2>
            <p className="text-sm text-slate-500 mb-6">Quét bằng camera điện thoại (Không cần mạng)</p>
            
            {/* Khối vẽ hình ảnh QR */}
            <div className="bg-white p-4 rounded-xl border-4 border-slate-100 shadow-sm mb-6">
              <QRCodeSVG value={selectedQrData} size={200} level="M" />
            </div>
            
            {/* Khối hiển thị chữ mẫu bên trong QR */}
            <div className="bg-slate-50 w-full p-4 rounded-xl border text-left mb-6">
              <p className="text-xs font-bold text-slate-400 mb-2 uppercase">Nội dung sẽ hiện khi quét:</p>
              <pre className="text-sm font-medium text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">
                {selectedQrData}
              </pre>
            </div>
            
            <button onClick={() => setIsQrModalOpen(false)} className="w-full bg-slate-800 text-white font-bold py-3 rounded-xl hover:bg-slate-700 transition">
              Đóng lại
            </button>
          </div>
        </div>
      )}
    </div>
  );
}