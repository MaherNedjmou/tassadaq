'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Building2, Calendar, ArrowUp, ArrowDown } from 'lucide-react';

export default function StatisticsPage() {

  // Sample data for donations over time
  const donationsData = [
    { name: 'جانفي', amount: 450000 },
    { name: 'فيفري', amount: 520000 },
    { name: 'مارس', amount: 480000 },
    { name: 'افريل', amount: 650000 },
    { name: 'ماي', amount: 720000 },
    { name: 'جوان', amount: 680000 },
  ];

  // Sample data for requests by category
  const requestsData = [
    { name: 'أرامل وأيتام', value: 145, color: '#10b981' },
    { name: 'حالات صحية', value: 98, color: '#3b82f6' },
    { name: 'طلاب محتاجون', value: 67, color: '#f59e0b' },
    { name: 'عاطلون', value: 54, color: '#ef4444' },
    { name: 'أسر محتاجة', value: 123, color: '#8b5cf6' },
    { name: 'مسنون', value: 43, color: '#ec4899' },
  ];

  // Sample data for donation categories
  const categoryData = [
    { name: 'الأرامل والأيتام', amount: 1250000 },
    { name: 'قفة رمضان', amount: 980000 },
    { name: 'العلاج', amount: 750000 },
    { name: 'التعليم', amount: 620000 },
    { name: 'أضحية العيد', amount: 890000 },
    { name: 'المسنون', amount: 430000 },
  ];

  // Stats cards data
  const stats = [
    {
      title: 'إجمالي التبرعات',
      value: '250,000 دج',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'طلبات المساعدة',
      value: '530',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'المؤسسات المشاركة',
      value: '24',
      icon: Building2,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'المتصدقون',
      value: '1,247',
      icon: TrendingUp,
      color: 'from-yellow-500 to-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold text-green-800 mb-2 font-reemkufi">
          لوحة الإحصائيات
        </h1>
      </motion.div>


      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`h-2 bg-linear-to-r ${stat.color}`} />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-linear-to-br ${stat.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Donations Line Chart */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">التبرعات الشهرية</h2>
              <p className="text-sm text-gray-500">آخر 6 أشهر</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={donationsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="#10b981" 
                strokeWidth={3}
                name="المبلغ (دج)"
                dot={{ fill: '#10b981', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Requests Pie Chart */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">طلبات المساعدة حسب الفئة</h2>
              <p className="text-sm text-gray-500">توزيع الطلبات</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={requestsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {requestsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Category Bar Chart */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 rounded-lg">
            <DollarSign className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">التبرعات حسب الفئة</h2>
            <p className="text-sm text-gray-500">مقارنة المبالغ المجمعة</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend />
            <Bar 
              dataKey="amount" 
              fill="url(#colorGradient)" 
              radius={[8, 8, 0, 0]}
              name="المبلغ (دج)"
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#059669" stopOpacity={0.8}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        className="mt-8 bg-white rounded-2xl shadow-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h2 className="text-xl font-bold text-gray-800 mb-4">النشاط الأخير</h2>
        <div className="space-y-4">
          {[
            { type: 'donation', text: 'تبرع جديد بقيمة 50,000 دج لفئة الأرامل والأيتام', time: 'منذ 5 دقائق', color: 'green' },
            { type: 'request', text: 'طلب مساعدة جديد - حالة صحية', time: 'منذ 15 دقيقة', color: 'blue' },
            { type: 'organization', text: 'انضمام مؤسسة خيرية جديدة', time: 'منذ ساعة', color: 'purple' },
            { type: 'donation', text: 'تبرع جديد بقيمة 25,000 دج لفئة التعليم', time: 'منذ ساعتين', color: 'green' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <div className={`w-2 h-2 rounded-full bg-${activity.color}-500`} />
              <div className="flex-1">
                <p className="text-gray-800 font-medium">{activity.text}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}