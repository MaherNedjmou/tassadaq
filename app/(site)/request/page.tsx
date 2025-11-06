'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, CheckCircle, FileText } from 'lucide-react';

export default function RequestPage() {
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [category, setCategory] = useState('');
  const [identityCard, setIdentityCard] = useState<File | null>(null);
  const [proofDocument, setProofDocument] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: 'widows_orphans', label: 'الأرامل والأيتام' },
    { value: 'ramadan', label: 'قفة رمضان' },
    { value: 'eid_aladha', label: 'أضحية العيد' },
    { value: 'education', label: 'التعليم' },
    { value: 'health', label: 'العلاج' },
    { value: 'elderly', label: 'المسنون' },
    { value: 'refugees', label: 'اللاجئون' },
    { value: 'marriage', label: 'مساعدات الزواج' },
  ];

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = e.target.value.replace(/\D/g, '').substr(0, 10);
    setPhoneNumber(formatted);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'identity' | 'proof') => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'identity') {
        setIdentityCard(file);
      } else {
        setProofDocument(file);
      }
    }
  };

  const removeFile = (type: 'identity' | 'proof') => {
    if (type === 'identity') {
      setIdentityCard(null);
    } else {
      setProofDocument(null);
    }
  };

  const handleContinue = () => {
    if (!phoneNumber || phoneNumber.length !== 10) {
      alert('الرجاء إدخال رقم هاتف صحيح (10 أرقام)');
      return;
    }
    if (!category) {
      alert('الرجاء اختيار الفئة التي تصفك');
      return;
    }
    setStep(2);
  };

  const handleSubmit = () => {
    if (!identityCard) {
      alert('الرجاء رفع بطاقة الهوية');
      return;
    }
    if (!proofDocument) {
      alert('الرجاء رفع الملف الذي يثبت حاجتك');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      console.log('Request submitted:', { phoneNumber, category, identityCard, proofDocument });
      alert('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً');
      // Reset form
      setStep(1);
      setPhoneNumber('');
      setCategory('');
      setIdentityCard(null);
      setProofDocument(null);
      setIsSubmitting(false);
    }, 2000);
  };

  const FileUploadBox = ({ 
    file, 
    type, 
    label, 
    accept 
  }: { 
    file: File | null; 
    type: 'identity' | 'proof'; 
    label: string;
    accept: string;
  }) => (
    <div className="space-y-2">
      <label className="block text-gray-700 font-semibold">
        {label} *
      </label>
      
      {!file ? (
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-yellow-500 hover:bg-yellow-50 transition-all">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-12 h-12 text-gray-400 mb-3" />
            <p className="mb-2 text-sm text-gray-600 font-semibold">
              اضغط لرفع الملف
            </p>
            <p className="text-xs text-gray-500">
              PNG, JPG, PDF (حجم أقصى 5MB)
            </p>
          </div>
          <input
            type="file"
            className="hidden"
            accept={accept}
            onChange={(e) => handleFileUpload(e, type)}
          />
        </label>
      ) : (
        <motion.div
          className="flex items-center justify-between w-full p-4 bg-green-50 border-2 border-green-300 rounded-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm font-semibold text-gray-800">{file.name}</p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => removeFile(type)}
            className="p-2 hover:bg-red-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-red-600" />
          </button>
        </motion.div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-amber-50 to-orange-50 py-12 px-4">
      {/* Header */}
      <motion.div
        className="max-w-4xl mx-auto text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold font-reemkufi text-yellow-800 mb-4">
          صفحة طلب المساعدة
        </h1>
        <p className="text-xl text-yellow-700 font-reemkufi leading-relaxed">
          " وَفِي أَمْوَالِهِمْ حَقٌّ لِلسَّائِلِ وَالْمَحْرُومِ "
        </p>
        <p className="text-sm text-yellow-600 mt-2">﴿ الذاريات:19 ﴾</p>
      </motion.div>

      {/* Progress Steps */}
      <div className="max-w-3xl mx-auto mb-8">
        <div className="flex items-center justify-center gap-4">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-yellow-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-yellow-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="font-semibold hidden md:inline">المعلومات الأساسية</span>
          </div>
          <div className={`h-1 w-16 ${step >= 2 ? 'bg-yellow-600' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-yellow-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-yellow-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="font-semibold hidden md:inline">الوثائق المطلوبة</span>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Basic Information */}
        {step === 1 && (
          <motion.div
            key="step1"
            className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="bg-linear-to-r from-yellow-600 to-amber-600 p-8 text-white">
              <h2 className="text-3xl font-reemkufi text-center">نموذج طلب المساعدة</h2>
              <p className="text-center mt-2 text-yellow-50">املأ النموذج أدناه </p>
            </div>

            <div className="p-8 space-y-8">
              {/* Phone Number */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-yellow-200 pb-2">
                  رقم الهاتف
                </h3>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    رقم الهاتف للتواصل *
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-500 focus:outline-none transition-colors text-gray-800 text-lg text-right"
                    placeholder="05XXXXXXXX"
                    maxLength={10}
                  />
                </div>
              </div>

              {/* Category Selection */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-yellow-200 pb-2">
                  اختر الفئة التي تصف احتياجك
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map((cat) => (
                    <motion.button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl transition-all ${
                        category === cat.value
                          ? 'border-yellow-500 bg-yellow-50 shadow-md'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <svg 
                        className="w-16 h-16 mb-3" 
                        viewBox="0 0 64 64" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Basket body */}
                        <path 
                          d="M12 24 L16 52 C16 54 17 56 20 56 L44 56 C47 56 48 54 48 52 L52 24 Z" 
                          fill={category === cat.value ? '#fde68a' : '#d1d5db'}  // warm amber
                          stroke={category === cat.value ? '#b45309' : '#6b7280'} // amber-brown
                          strokeWidth="2"
                        />
                        {/* Basket rim */}
                        <rect 
                          x="8" 
                          y="20" 
                          width="48" 
                          height="6" 
                          rx="2"
                          fill={category === cat.value ? '#f59e0b' : '#9ca3af'} // amber-500
                          stroke={category === cat.value ? '#b45309' : '#6b7280'}
                          strokeWidth="2"
                        />
                        {/* Basket handle */}
                        <path 
                          d="M20 20 C20 12 24 8 32 8 C40 8 44 12 44 20" 
                          stroke={category === cat.value ? '#b45309' : '#6b7280'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                        {/* Basket weave pattern */}
                        <line x1="24" y1="28" x2="26" y2="50" stroke={category === cat.value ? '#b45309' : '#6b7280'} strokeWidth="1.5" opacity="0.4"/>
                        <line x1="32" y1="28" x2="32" y2="50" stroke={category === cat.value ? '#b45309' : '#6b7280'} strokeWidth="1.5" opacity="0.4"/>
                        <line x1="40" y1="28" x2="38" y2="50" stroke={category === cat.value ? '#b45309' : '#6b7280'} strokeWidth="1.5" opacity="0.4"/>
                      </svg>
                      <span className={`text-gray-800 font-bold text-base text-center ${
                        category === cat.value ? 'text-yellow-700' : ''
                      }`}>
                        {cat.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-blue-900 mb-2">ملاحظة مهمة</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• جميع المعلومات المقدمة سرية تماماً</li>
                      <li>• سيتم التحقق من طلبك من قبل فريقنا</li>
                      <li>• قد يستغرق التحقق من 24 إلى 48 ساعة</li>
                      <li>• سيتم التواصل معك عبر رقم الهاتف المقدم</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Continue Button */}
              <motion.button
                type="button"
                onClick={handleContinue}
                className="w-full bg-linear-to-r from-yellow-600 to-amber-600 text-white py-5 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                متابعة إلى رفع الوثائق
              </motion.button>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="w-full py-3 text-gray-600 hover:text-gray-800 font-semibold transition-colors"
              >
                ← العودة
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Document Upload */}
        {step === 2 && (
          <motion.div
            key="step2"
            className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="bg-linear-to-r from-yellow-600 to-amber-600 p-8 text-white">
              <h2 className="text-3xl font-reemkufi text-center">رفع الوثائق المطلوبة</h2>
              <p className="text-center mt-2 text-yellow-50">الرجاء رفع الملفات التالية للتحقق</p>
            </div>

            <div className="p-8 space-y-8">
              {/* Identity Card Upload */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-yellow-200 pb-2">
                  بطاقة الهوية
                </h3>
                <FileUploadBox
                  file={identityCard}
                  type="identity"
                  label="بطاقة الهوية الوطنية"
                  accept="image/*,.pdf"
                />
              </div>

              {/* Proof Document Upload */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-yellow-200 pb-2">
                  إثبات الحاجة
                </h3>
                <FileUploadBox
                  file={proofDocument}
                  type="proof"
                  label="الملف الذي يثبت حاجتك (تقرير طبي، شهادة عائلية، إلخ)"
                  accept="image/*,.pdf,.doc,.docx"
                />
                <p className="text-sm text-gray-500">
                  يمكن رفع تقارير طبية، شهادات عائلية، وثائق عمل، أو أي مستند يثبت حاجتك
                </p>
              </div>

              {/* Submit Button */}
              <motion.button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`w-full py-5 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-linear-to-r from-yellow-600 to-amber-600 text-white'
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
                  'إرسال الطلب '
                )}
              </motion.button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full py-3 text-gray-600 hover:text-gray-800 font-semibold transition-colors"
              >
                ← العودة
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}