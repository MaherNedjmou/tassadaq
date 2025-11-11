'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Donation {
  id: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  cardNumber?: string;
  phoneNumber?: string;
  transactionId: string;
}

export default function AdminDonationsPage() {
  // Mock data - replace with actual API call
  const [donations] = useState<Donation[]>([
    {
      id: '1',
      amount: 5000,
      category: 'widows_orphans',
      paymentMethod: 'cib',
      date: '2024-11-07T14:30:00',
      cardNumber: '**** **** **** 1234',
      transactionId: 'TRX-2024110701'
    },
    {
      id: '2',
      amount: 1000,
      category: 'ramadan',
      paymentMethod: 'edahabia',
      date: '2024-11-07T13:15:00',
      cardNumber: '**** **** **** 5678',
      transactionId: 'TRX-2024110702'
    },
    {
      id: '3',
      amount: 10000,
      category: 'eid_aladha',
      paymentMethod: 'baridimob',
      date: '2024-11-07T12:00:00',
      phoneNumber: '0555******',
      transactionId: 'TRX-2024110703'
    },
    {
      id: '4',
      amount: 500,
      category: 'education',
      paymentMethod: 'cib',
      date: '2024-11-06T16:45:00',
      cardNumber: '**** **** **** 9012',
      transactionId: 'TRX-2024110604'
    },
    {
      id: '5',
      amount: 2000,
      category: 'health',
      paymentMethod: 'edahabia',
      date: '2024-11-06T15:30:00',
      cardNumber: '**** **** **** 3456',
      transactionId: 'TRX-2024110605'
    }
  ]);

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterPayment, setFilterPayment] = useState<string>('all');

  const categories: { [key: string]: string } = {
    'widows_orphans': 'الأرامل والأيتام',
    'ramadan': 'قفة رمضان',
    'eid_aladha': 'أضحية العيد',
    'eid_alfitr': 'ملابس العيد',
    'education': 'التعليم',
    'health': 'العلاج',
    'elderly': 'المسنون',
    'marriage': 'نفقات الزواج'
  };

  const paymentMethods: { [key: string]: string } = {
    'cib': 'CIB',
    'edahabia': 'eDahabia',
    'baridimob': 'BaridiMob'
  };

  // Filter donations
  const filteredDonations = donations.filter(donation => {
    const matchesCategory = filterCategory === 'all' || donation.category === filterCategory;
    const matchesPayment = filterPayment === 'all' || donation.paymentMethod === filterPayment;
    
    return matchesCategory && matchesPayment;
  });

  // Calculate statistics
  const totalAmount = filteredDonations.reduce((sum, d) => sum + d.amount, 0);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ar-DZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-emerald-50 to-teal-50 p-8">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold text-green-800 mb-2 font-reemkufi">
          لوحة الصدقات
        </h1>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 border-r-4 border-green-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-gray-600 text-sm mb-1">إجمالي الصدقات</p>
          <p className="text-3xl font-bold text-gray-800">{filteredDonations.length}</p>
        </motion.div>

        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 border-r-4 border-blue-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-gray-600 text-sm mb-1">المبلغ الإجمالي</p>
          <p className="text-3xl font-bold text-gray-800">{totalAmount.toLocaleString()} دج</p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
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
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors bg-white"
            >
              <option value="all">الكل</option>
              {Object.entries(categories).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Payment Method Filter */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm">
              طريقة الدفع
            </label>
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors bg-white"
            >
              <option value="all">الكل</option>
              {Object.entries(paymentMethods).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Donations Table */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-linear-to-r from-green-600 to-emerald-600 text-white">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-bold">رقم المعاملة</th>
                <th className="px-6 py-4 text-right text-sm font-bold">المبلغ</th>
                <th className="px-6 py-4 text-right text-sm font-bold">الفئة</th>
                <th className="px-6 py-4 text-right text-sm font-bold">طريقة الدفع</th>
                <th className="px-6 py-4 text-right text-sm font-bold">معلومات الدفع</th>
                <th className="px-6 py-4 text-right text-sm font-bold">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    لا توجد صدقات
                  </td>
                </tr>
              ) : (
                filteredDonations.map((donation, index) => (
                  <motion.tr
                    key={donation.id}
                    className="border-b border-gray-200 hover:bg-green-50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4 text-sm font-mono text-gray-700">
                      {donation.transactionId}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-800">
                      {donation.amount.toLocaleString()} دج
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {categories[donation.category]}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold">
                        {paymentMethods[donation.paymentMethod]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                      {donation.cardNumber || donation.phoneNumber || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600" dir="rtl">
                      {formatDate(donation.date)}
                    </td>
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