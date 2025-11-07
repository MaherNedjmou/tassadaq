"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Pill,
  UtensilsCrossed,
  School,
  BookOpenCheck,
  HelpCircle,
} from "lucide-react";

export default function AdminOrganizationsPage() {
  const [filterType, setFilterType] = useState("all");

  type OrgTypeKey =
    | "عيادة"
    | "صيدلية"
    | "مطعم"
    | "مدرسة خاصة"
    | "دروس دعم"
    | "أخرى";

  const types: Record<OrgTypeKey, React.ReactNode> = {
    "عيادة": <Stethoscope className="w-5 h-5 text-blue-700" />,
    "صيدلية": <Pill className="w-5 h-5 text-blue-700" />,
    "مطعم": <UtensilsCrossed className="w-5 h-5 text-blue-700" />,
    "مدرسة خاصة": <School className="w-5 h-5 text-blue-700" />,
    "دروس دعم": <BookOpenCheck className="w-5 h-5 text-blue-700" />,
    "أخرى": <HelpCircle className="w-5 h-5 text-blue-700" />,
  };

  const organizations = [
    {
      id: "ORG-001",
      name: "عيادة نور",
      phone: "0550123456",
      type: "عيادة",
      description: "خدمات فحص مجانية أسبوعياً",
      date: "2024-11-08T10:15:00",
    },
    {
      id: "ORG-002",
      name: "صيدلية الشفاء",
      phone: "0770789456",
      type: "صيدلية",
      description: "توفير أدوية مجانية للحالات المحتاجة",
      date: "2024-11-07T14:20:00",
    },
    {
      id: "ORG-003",
      name: "مطعم الرحمة",
      phone: "0661567890",
      type: "مطعم",
      description: "وجبات يومية للمحتاجين",
      date: "2024-11-05T17:00:00",
    },
  ];

  const filtered = organizations.filter(
    (o) => filterType === "all" || o.type === filterType
  );

  const totalOrgs = organizations.length;

  const formatDate = (d: string) =>
    new Intl.DateTimeFormat("ar-DZ", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(d));

  return (
    <div
      className="min-h-screen bg-linear-to-br from-blue-50 via-blue-100 to-blue-200 p-8"
      dir="rtl"
    >
      {/* Header */}
      <motion.h1
        className="text-4xl font-bold text-blue-900 mb-8 font-reemkufi"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        المؤسسات المتصدقة
      </motion.h1>

      {/* ✅ Statistics + Filter Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        {/* Total Organizations */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 border-r-4 border-blue-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-gray-600 text-sm mb-1">إجمالي المؤسسات</p>
          <p className="text-3xl font-bold text-gray-800">{totalOrgs}</p>
        </motion.div>

        {/* Filter Card */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <label className="block text-gray-700 font-semibold mb-2 text-sm">
            نوع المؤسسة
          </label>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 bg-white"
          >
            <option value="all">الكل</option>
            {Object.keys(types).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </motion.div>
      </div>

      {/* Table */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="p-4 text-sm font-semibold">الرمز</th>
                <th className="p-4 text-sm font-semibold">الاسم</th>
                <th className="p-4 text-sm font-semibold">رقم الهاتف</th>
                <th className="p-4 text-sm font-semibold">النوع</th>
                <th className="p-4 text-sm font-semibold">الوصف</th>
                <th className="p-4 text-sm font-semibold">تاريخ التسجيل</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-gray-500">
                    لا توجد مؤسسات مطابقة
                  </td>
                </tr>
              ) : (
                filtered.map((org, i) => (
                  <motion.tr
                    key={org.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-gray-200 hover:bg-blue-50"
                  >
                    <td className="p-4 font-semibold text-gray-800">{org.id}</td>
                    <td className="p-4 text-gray-800">{org.name}</td>
                    <td className="p-4 text-gray-800 font-mono">{org.phone}</td>

                    <td className="p-4 flex items-center gap-2">
                      {types[org.type as OrgTypeKey]}
                      <span>{org.type}</span>
                    </td>

                    <td className="p-4 text-gray-700">{org.description}</td>

                    <td className="p-4 text-gray-600">{formatDate(org.date)}</td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
