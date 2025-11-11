"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, X, FileText } from "lucide-react";
import { filter } from "framer-motion/client";

export default function AdminRequestsPage() {
  const [previewFile, setPreviewFile] = useState<string | null>(null);

  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const requests = [
    {
      id: "REQ-001",
      phone: "0551284416",
      category: "widows",
      categoryLabel: "الأرامل والأيتام",
      idCard: "id_001.jpg",
      proof: "proof_001.pdf",
      date: "2024-11-07T14:30:00",
      status: "pending",
    },
    {
      id: "REQ-002",
      phone: "0770776651",
      category: "ramadan",
      categoryLabel: "قفة رمضان",
      idCard: "id_022.jpg",
      proof: "proof_022.png",
      date: "2024-11-06T17:45:00",
      status: "accepted",
    },
    {
      id: "REQ-003",
      phone: "0662334455",
      category: "health",
      categoryLabel: "العلاج",
      idCard: "id_145.jpg",
      proof: "proof_145.png",
      date: "2024-11-06T10:12:00",
      status: "rejected",
    },
  ];

  const categories: Record<string, string> = {
    widows_orphans: 'الأرامل والأيتام',
    ramadan: 'قفة رمضان',
    eid_aladha: 'أضحية العيد',
    eid_alfitr: 'ملابس العيد',
    education: 'التعليم',
    health: 'العلاج',
    elderly: 'المسنون',
    marriage: 'نفقات الزواج'
  };

  const statusStyles: any = {
    pending: "bg-yellow-100 text-yellow-700 border-yellow-300",
    accepted: "bg-green-100 text-green-700 border-green-300",
    rejected: "bg-red-100 text-red-700 border-red-300",
  };

  // Filter results
  const filtered = requests.filter((r) => {
    const matchCat = filterCategory === "all" || r.category === filterCategory;
    const matchStatus = filterStatus === "all" || r.status === filterStatus;
    return matchCat && matchStatus;
  });

  // Statistics
  const totalRequests = filtered.length;
  const pendingCount = filtered.filter((r) => r.status === "pending").length;

  const formatDate = (d: string) =>
    new Intl.DateTimeFormat("ar-DZ", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(d));

  return (
    <div className="min-h-screen bg-yellow-50  p-8">

      {/* Header */}
      <motion.h1
        className="text-4xl font-bold text-yellow-600 mb-6 font-reemkufi"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        طلبات المساعدة
      </motion.h1>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 border-r-4 border-green-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-gray-600 text-sm mb-1">عدد الطلبات</p>
          <p className="text-3xl font-bold text-gray-800">{totalRequests}</p>
        </motion.div>

        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 border-r-4 border-yellow-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-gray-600 text-sm mb-1">طلبات قيد المراجعة</p>
          <p className="text-3xl font-bold text-gray-800">{pendingCount}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Category Filter */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm">
              الفئة
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-yellow-500"
            >
              <option value="all">الكل</option>
              {Object.entries(categories).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm">
              الحالة
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-yellow-500"
            >
              <option value="all">الكل</option>
              <option value="pending">قيد المراجعة</option>
              <option value="accepted">مقبول</option>
              <option value="rejected">مرفوض</option>
            </select>
          </div>

        </div>
      </motion.div>

      {/*Requests Table */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <table className="w-full text-right" dir="rtl">
          <thead className="bg-yellow-600 text-white">
            <tr>
              <th className="p-4 text-sm font-semibold">رقم الطلب</th>
              <th className="p-4 text-sm font-semibold">رقم الهاتف</th>
              <th className="p-4 text-sm font-semibold">الفئة</th>
              <th className="p-4 text-sm font-semibold">بطاقة الهوية</th>
              <th className="p-4 text-sm font-semibold">وثيقة الإثبات</th>
              <th className="p-4 text-sm font-semibold">التاريخ</th>
              <th className="p-4 text-sm font-semibold">الحالة</th>
              <th className="p-4 text-sm font-semibold">الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            { filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    لا توجد طلبات
                  </td>
                </tr>
            ) : (
            filtered.map((req, i) => (
              <motion.tr
                key={req.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-gray-200 hover:bg-yellow-50"
              >
                <td className="p-3 font-semibold text-gray-800">{req.id}</td>
                <td className="p-3 text-gray-700">{req.phone}</td>
                <td className="p-3 text-gray-700">{req.categoryLabel}</td>

                <td className="p-3">
                  <button
                    onClick={() => setPreviewFile("id")}
                    className="text-blue-700 hover:underline flex items-center gap-1"
                  >
                    <Eye size={16} /> عرض
                  </button>
                </td>

                <td className="p-3">
                  <button
                    onClick={() => setPreviewFile("proof")}
                    className="text-blue-700 hover:underline flex items-center gap-1"
                  >
                    <Eye size={16} /> عرض
                  </button>
                </td>

                <td className="p-3 text-gray-700 whitespace-nowrap">
                  {formatDate(req.date)}
                </td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-lg border text-sm font-semibold ${statusStyles[req.status]}`}
                  >
                    {req.status === "pending" && "قيد المراجعة"}
                    {req.status === "accepted" && "مقبول"}
                    {req.status === "rejected" && "مرفوض"}
                  </span>
                </td>

                <td className="p-3">
                  <div className="flex gap-2 justify-center">
                    <button className="px-4 py-1 rounded-lg bg-green-600 text-white hover:bg-green-700">
                      قبول
                    </button>
                    <button className="px-4 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700">
                      رفض
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))
          )}
          </tbody>
        </table>
      </div>

      {/* Fake Preview Modal (No backend required) */}
      {previewFile && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full relative">

            {/* Close */}
            <button
              onClick={() => setPreviewFile(null)}
              className="absolute top-3 left-3 bg-gray-100 hover:bg-gray-200 p-2 rounded-full"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
              معاينة الملف
            </h2>

            <div className="w-40 h-40 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <FileText size={60} className="text-gray-400" />
            </div>

            <p className="text-gray-600 text-center">
              لا توجد ملفات حقيقية حالياً.<br />
              سيتم عرض الوثيقة هنا 
            </p>

            <button
              onClick={() => setPreviewFile(null)}
              className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 w-full"
            >
              حسناً
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
