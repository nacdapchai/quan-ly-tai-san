"use server";
import { prisma } from "@/lib/prisma";

export async function getAssets() {
  return await prisma.asset.findMany({ orderBy: { id: 'desc' } });
}

export async function getAssetHistory(assetId: string) {
  return await prisma.assetHistory.findMany({
    where: { assetId },
    orderBy: { date: 'desc' }
  });
}

export async function createAsset(data: any) {
  return await prisma.asset.create({
    data: {
      id: data.id,
      name: data.name,
      category: data.category || "Khác",
      status: data.status,
      assignedTo: data.assignedTo || "Kho",
      location: data.location || "",
      project: data.project || "Chưa phân bổ",
      purchaseDate: data.purchaseDate || null,
      warrantyExpiry: data.warrantyExpiry || null,
      notes: data.notes || "",
      histories: {
        create: {
          action: "Đăng ký thiết bị",
          performedBy: "Hệ thống",
          notes: `Dự án: ${data.project || "Chưa phân bổ"} | Loại: ${data.category}`,
        }
      }
    },
  });
}

export async function updateAsset(id: string, data: any) {
  return await prisma.asset.update({
    where: { id },
    data: {
      name: data.name,
      category: data.category,
      status: data.status,
      assignedTo: data.assignedTo,
      location: data.location,
      project: data.project,
      purchaseDate: data.purchaseDate,
      warrantyExpiry: data.warrantyExpiry,
      notes: data.notes,
      histories: {
        create: {
          action: "Cập nhật / Luân chuyển",
          performedBy: data.assignedTo || "Hệ thống",
          notes: `Trạng thái: ${data.status} | Dự án: ${data.project} | Người giữ: ${data.assignedTo}`,
        }
      }
    },
  });
}

export async function deleteAsset(id: string) {
  return await prisma.asset.delete({ where: { id } });
}