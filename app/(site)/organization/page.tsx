'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  Stethoscope,
  Pill,
  UtensilsCrossed,
  School,
  BookOpenCheck,
  Building2,
  HelpCircle,
} from 'lucide-react';

export default function OrganizationPage() {
  const [orgName, setOrgName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [type, setType] = useState('');
  const [customType, setCustomType] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const types = [
    { name: 'عيادة', icon: <Stethoscope className="w-5 h-5 text-blue-700" /> },
    { name: 'صيدلية', icon: <Pill className="w-5 h-5 text-blue-700" /> },
    { name: 'مطعم', icon: <UtensilsCrossed className="w-5 h-5 text-blue-700" /> },
    { name: 'مدرسة خاصة', icon: <School className="w-5 h-5 text-blue-700" /> },
    { name: 'دروس دعم', icon: <BookOpenCheck className="w-5 h-5 text-blue-700" /> },
    { name: 'أخرى', icon: <HelpCircle className="w-5 h-5 text-blue-700" /> },
  ];

  const handleSubmit = () => {
    if (!orgName || !phoneNumber || !type || (type === 'أخرى' && !customType) || !description) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      console.log('Organization submitted:', { orgName, phoneNumber, type, customType, description });
      alert('تم تسجيل منظمتكم بنجاح! سيتم التواصل معكم قريباً.');
      setOrgName('');
      setPhoneNumber('');
      setType('');
      setCustomType('');
      setDescription('');
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-blue-100 to-blue-200 py-12 px-4">
      {/* Header */}
      <motion.div
        className="max-w-4xl mx-auto text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold font-reemkufi text-blue-900 mb-4">
          تسجيل المؤسسات المتصدقة
        </h1>
        <p className="text-xl text-blue-800 font-reemkufi leading-relaxed">
          " وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ "
        </p>
        <p className="text-sm text-blue-700 mt-2">﴿ المائدة:2 ﴾</p>
      </motion.div>

      {/* Form Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key="orgForm"
          className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
        >
          {/* Header Banner */}
          <div className="bg-linear-to-r from-blue-800 to-blue-600 p-8 text-white">
            <h2 className="text-3xl font-reemkufi text-center">نموذج المؤسسة</h2>
            <p className="text-center mt-2 text-blue-100">
              املأ المعلومات التالية للتصدق
            </p>
          </div>

          <div className="p-8 space-y-8">
            {/* Organization Name */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">
                اسم المؤسسة
              </h3>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-blue-900 text-lg"
                placeholder="مثلاً: عيادة نور"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">
                رقم الهاتف
              </h3>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').substr(0, 10))}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-blue-900 text-lg text-right"
                placeholder="05XXXXXXXX"
                maxLength={10}
              />
            </div>

            {/* Organization Type */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">
                نوع المؤسسة
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {types.map(({ name, icon }) => (
                  <motion.button
                    key={name}
                    type="button"
                    onClick={() => setType(name)}
                    className={`flex flex-col items-center justify-center gap-2 p-4 border-2 rounded-xl font-semibold transition-all ${
                      type === name
                        ? 'border-blue-600 bg-blue-50 shadow-md text-blue-800'
                        : 'border-gray-200 hover:border-blue-400 text-blue-800'
                    }`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {icon}
                    <span>{name}</span>
                  </motion.button>
                ))}
              </div>

              {type === 'أخرى' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <input
                    type="text"
                    value={customType}
                    onChange={(e) => setCustomType(e.target.value)}
                    className="w-full px-6 py-4 mt-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-blue-900 text-lg"
                    placeholder="اكتب نوع المؤسسة هنا"
                  />
                </motion.div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">
                خدمات المؤسسة
              </h3>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-blue-900 text-lg"
                rows={3}
                placeholder="صف بإيجاز ما تقوم به مؤسستكم وما يمكنكم تقديمه..."
              />
            </div>

            {/* Note */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-blue-900 mb-2">ملاحظات مهمة</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• المعلومات المقدمة سرّية ولن تُشارك مع أي طرف ثالث</li>
                    <li>• سيتم التواصل للتحقق من صحة البيانات</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`w-full py-5 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-linear-to-r from-blue-700 to-blue-500 text-white'
              }`}
              whileHover={!isSubmitting ? { scale: 1.02 } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  جاري الإرسال...
                </span>
              ) : (
                'إرسال المعلومات'
              )}
            </motion.button>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="w-full py-3 text-blue-800 hover:text-blue-900 font-semibold transition-colors"
            >
              ← العودة
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
