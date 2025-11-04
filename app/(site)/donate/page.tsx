'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DonatePage() {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('general');
  const [paymentMethod, setPaymentMethod] = useState('cib');
  
  // Payment form fields
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    phoneNumber: '',
    otp: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [showOTP, setShowOTP] = useState(false);

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      const formatted = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      setPaymentData(prev => ({ ...prev, [name]: formatted }));
    } 
    // Format expiry date
    else if (name === 'expiryDate') {
      const formatted = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').substr(0, 5);
      setPaymentData(prev => ({ ...prev, [name]: formatted }));
    }
    // Limit CVV to 3 digits
    else if (name === 'cvv') {
      const formatted = value.replace(/\D/g, '').substr(0, 3);
      setPaymentData(prev => ({ ...prev, [name]: formatted }));
    }
    // Format phone number
    else if (name === 'phoneNumber') {
      const formatted = value.replace(/\D/g, '').substr(0, 10);
      setPaymentData(prev => ({ ...prev, [name]: formatted }));
    }
    // Limit OTP to 6 digits
    else if (name === 'otp') {
      const formatted = value.replace(/\D/g, '').substr(0, 6);
      setPaymentData(prev => ({ ...prev, [name]: formatted }));
    }
    else {
      setPaymentData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleContinue = () => {
    if (!amount || parseFloat(amount) < 1) {
      alert('الرجاء إدخال مبلغ صحيح');
      return;
    }
    setStep(2);
  };

  const handleSendOTP = () => {
    if (paymentMethod === 'baridimob') {
      if (!paymentData.phoneNumber || paymentData.phoneNumber.length !== 10) {
        alert('الرجاء إدخال رقم هاتف صحيح');
        return;
      }
    } else {
      if (!paymentData.cardNumber || !paymentData.cardHolder || !paymentData.expiryDate || !paymentData.cvv) {
        alert('الرجاء ملء جميع حقول البطاقة');
        return;
      }
    }
    
    setIsProcessing(true);
    setTimeout(() => {
      setShowOTP(true);
      setIsProcessing(false);
      alert('تم إرسال رمز التحقق إلى هاتفك');
    }, 1500);
  };

  const handleConfirmPayment = () => {
    if (!paymentData.otp || paymentData.otp.length !== 6) {
      alert('الرجاء إدخال رمز التحقق المكون من 6 أرقام');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      console.log('Payment completed:', { amount, category, paymentMethod, paymentData });
      alert('✅ تمت عملية الصدقة بنجاح! جزاك الله خيراً');
      // Reset form
      setStep(1);
      setAmount('');
      setPaymentData({
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cvv: '',
        phoneNumber: '',
        otp: ''
      });
      setShowOTP(false);
      setIsProcessing(false);
    }, 2000);
  };

  const predefinedAmounts = [100, 500, 1000, 5000, 10000];

  const categories = [
    { value: 'widows_orphans', label: 'الأرامل والأيتام' },
    { value: 'ramadan', label: 'قفة رمضان' },
    { value: 'eid_aladha', label: 'أضحية العيد' },
    { value: 'education', label: 'التعليم' },
    { value: 'health', label: 'العلاج'},
    { value: 'elderly', label: 'المسنون' },
    { value: 'refugees', label: 'اللاجئون' },
    { value: 'marriage', label: 'مساعدات الزواج' },
  ];

  const paymentMethods = [
    { value: 'cib', label: 'CIB', icon: '💳', description: 'بطاقة CIB' },
    { value: 'edahabia', label: 'eDahabia', icon: '💳', description: 'بطاقة الذهبية' },
    { value: 'baridimob', label: 'BaridiMob', icon: '📱', description: 'باريدي موب' }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-emerald-50 to-teal-50 py-12 px-4">
      {/* Header */}
      <motion.div
        className="max-w-4xl mx-auto text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold font-reemkufi text-green-800 mb-4">
          صفحة التصدق
        </h1>
        <p className="text-xl text-green-700 font-reemkufi leading-relaxed">
          " مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ "
        </p>
        <p className="text-sm text-green-600 mt-2">﴿ البقرة:261 ﴾</p>
        
      </motion.div>

      {/* Progress Steps */}
      <div className="max-w-3xl mx-auto mb-8">
        <div className="flex items-center justify-center gap-4">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="font-semibold hidden md:inline">اختيار المبلغ</span>
          </div>
          <div className={`h-1 w-16 ${step >= 2 ? 'bg-green-600' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="font-semibold hidden md:inline">معلومات الدفع</span>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Amount and Category Selection */}
        {step === 1 && (
          <motion.div
            key="step1"
            className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="bg-linear-to-r from-green-600 to-emerald-600 p-8 text-white">
              <h2 className="text-3xl font-reemkufi text-center">نموذج الصدقة</h2>
              <p className="text-center mt-2 text-green-50">املأ النموذج أدناه للتصدق</p>
            </div>

            <div className="p-8 space-y-8">
              {/* Amount Selection */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-green-200 pb-2">
                  قيمة الصدقة 
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {predefinedAmounts.map((amt) => (
                    <motion.button
                      key={amt}
                      type="button"
                      onClick={() => setAmount(amt.toString())}
                      className={`py-4 px-4 rounded-xl font-bold text-lg transition-all ${
                        amount === amt.toString()
                          ? 'bg-green-600 text-white shadow-lg scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {amt} دج
                    </motion.button>
                  ))}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    أو أدخل مبلغاً آخر *
                  </label>
                  <input
                    type="number"
                    name="amount"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-lg"
                    placeholder="المبلغ بالدينار الجزائري"
                  />
                </div>
              </div>

              {/* Category Selection */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-green-200 pb-2">
                  الفئة المخصصة لها الصدقة
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map((cat) => (
                    <motion.button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={`relative flex flex-col items-center justify-center p-6 border-2 rounded-xl transition-all overflow-hidden ${
                        category === cat.value
                          ? 'border-green-500 bg-green-50 shadow-md'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {/* Basket Icon */}
                      <svg 
                        className="w-16 h-16 mb-3" 
                        viewBox="0 0 64 64" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Basket body */}
                        <path 
                          d="M12 24 L16 52 C16 54 17 56 20 56 L44 56 C47 56 48 54 48 52 L52 24 Z" 
                          fill={category === cat.value ? '#86efac' : '#d1d5db'}
                          stroke={category === cat.value ? '#16a34a' : '#6b7280'}
                          strokeWidth="2"
                        />
                        {/* Basket rim */}
                        <rect 
                          x="8" 
                          y="20" 
                          width="48" 
                          height="6" 
                          rx="2"
                          fill={category === cat.value ? '#22c55e' : '#9ca3af'}
                          stroke={category === cat.value ? '#16a34a' : '#6b7280'}
                          strokeWidth="2"
                        />
                        {/* Basket handle */}
                        <path 
                          d="M20 20 C20 12 24 8 32 8 C40 8 44 12 44 20" 
                          stroke={category === cat.value ? '#16a34a' : '#6b7280'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                        {/* Basket weave pattern */}
                        <line x1="24" y1="28" x2="26" y2="50" stroke={category === cat.value ? '#16a34a' : '#6b7280'} strokeWidth="1.5" opacity="0.4"/>
                        <line x1="32" y1="28" x2="32" y2="50" stroke={category === cat.value ? '#16a34a' : '#6b7280'} strokeWidth="1.5" opacity="0.4"/>
                        <line x1="40" y1="28" x2="38" y2="50" stroke={category === cat.value ? '#16a34a' : '#6b7280'} strokeWidth="1.5" opacity="0.4"/>
                      </svg>
                      
                      {/* Category Name */}
                      <span className={`text-gray-800 font-bold text-base text-center ${
                        category === cat.value ? 'text-green-700' : ''
                      }`}>
                        {cat.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-green-200 pb-2">
                  طريقة الدفع
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {paymentMethods.map((method) => (
                    <motion.label
                      key={method.value}
                      className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl cursor-pointer transition-all ${
                        paymentMethod === method.value
                          ? 'border-green-500 bg-green-50 shadow-lg'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={paymentMethod === method.value}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="hidden"
                      />
                      <span className="text-4xl mb-2">{method.icon}</span>
                      <span className="text-gray-800 font-bold text-lg">{method.label}</span>
                      <span className="text-gray-600 text-sm mt-1">{method.description}</span>
                    </motion.label>
                  ))}
                </div>
              </div>

              {/* Continue Button */}
              <motion.button
                type="button"
                onClick={handleContinue}
                className="w-full bg-linear-to-r from-green-600 to-emerald-600 text-white py-5 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                متابعة إلى الدفع
              </motion.button>

                <button
                  type="button"
                  onClick={() => {
                    window.history.back();
                  }}
                  className="w-full py-3 text-gray-600 hover:text-gray-800 font-semibold transition-colors"
                >
                  ← العودة
                </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Payment Information */}
        {step === 2 && (
          <motion.div
            key="step2"
            className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="bg-linear-to-r from-green-600 to-emerald-600 p-8 text-white">
              <h2 className="text-3xl font-reemkufi text-center">معلومات الدفع</h2>
              <p className="text-center mt-2 text-green-50">المبلغ: {amount} دج</p>
            </div>

            <div className="p-8 space-y-6">
              {/* Card/Phone Payment Form */}
              {paymentMethod === 'baridimob' ? (
                // BaridiMob - Phone Number
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-green-200 pb-2">
                    رقم الهاتف
                  </h3>
                  
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      رقم باريدي موب *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={paymentData.phoneNumber}
                      onChange={handlePaymentChange}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-lg"
                      placeholder="05XXXXXXXX"
                      maxLength={10}
                    />
                  </div>
                </div>
              ) : (
                // Card Payment (CIB/eDahabia)
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-green-200 pb-2">
                    معلومات البطاقة 
                  </h3>
                  
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      رقم البطاقة *
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentData.cardNumber}
                      onChange={handlePaymentChange}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-lg font-mono"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      اسم حامل البطاقة *
                    </label>
                    <input
                      type="text"
                      name="cardHolder"
                      value={paymentData.cardHolder}
                      onChange={handlePaymentChange}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-lg uppercase"
                      placeholder="NOM PRENOM"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        تاريخ الانتهاء *
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={paymentData.expiryDate}
                        onChange={handlePaymentChange}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-lg font-mono"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        CVV *
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={paymentData.cvv}
                        onChange={handlePaymentChange}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-lg font-mono"
                        placeholder="123"
                        maxLength={3}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* OTP Section */}
              {showOTP && (
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-green-200 pb-2">
                    رمز التحقق
                  </h3>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                    <p>تم إرسال رمز التحقق إلى هاتفك المسجل</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      أدخل رمز التحقق (OTP) *
                    </label>
                    <input
                      type="text"
                      name="otp"
                      value={paymentData.otp}
                      onChange={handlePaymentChange}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-800 text-2xl font-mono text-center"
                      placeholder="000000"
                      maxLength={6}
                    />
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                {!showOTP ? (
                  <motion.button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={isProcessing}
                    className={`w-full py-5 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all ${
                      isProcessing
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-linear-to-r from-green-600 to-emerald-600 text-white'
                    }`}
                    whileHover={!isProcessing ? { scale: 1.02 } : {}}
                    whileTap={!isProcessing ? { scale: 0.98 } : {}}
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        جاري الإرسال...
                      </span>
                    ) : (
                      'إرسال رمز التحقق'
                    )}
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    onClick={handleConfirmPayment}
                    disabled={isProcessing}
                    className={`w-full py-5 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all ${
                      isProcessing
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-linear-to-r from-green-600 to-emerald-600 text-white'
                    }`}
                    whileHover={!isProcessing ? { scale: 1.02 } : {}}
                    whileTap={!isProcessing ? { scale: 0.98 } : {}}
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        جاري المعالجة...
                      </span>
                    ) : (
                      'تأكيد الدفع ✅'
                    )}
                  </motion.button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setShowOTP(false);
                    setPaymentData({
                      cardNumber: '',
                      cardHolder: '',
                      expiryDate: '',
                      cvv: '',
                      phoneNumber: '',
                      otp: ''
                    });
                  }}
                  className="w-full py-3 text-gray-600 hover:text-gray-800 font-semibold transition-colors"
                >
                  ← العودة
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}