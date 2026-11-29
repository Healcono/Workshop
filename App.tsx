
import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, CheckCircle, User, Award, ExternalLink, CreditCard, Lock, Download, Mail, MessageSquareText, UserCheck, Phone, Info, Globe } from 'lucide-react';
import Countdown from './components/Countdown';
import SurveyModal from './components/SurveyModal';
import CertificateModal from './components/CertificateModal';
import FAQ from './components/FAQ';
import { Participant } from './types';
import { CONFIG, IMAGES, LINKS } from './constants';

function App() {
  const [name, setName] = useState('');
  const [university, setUniversity] = useState('');
  const [isSurveyOpen, setIsSurveyOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [currentParticipant, setCurrentParticipant] = useState<Participant | null>(null);
  const [canGetCertificate, setCanGetCertificate] = useState(false);
  const [isWebinarOver, setIsWebinarOver] = useState(false);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      setCanGetCertificate(now >= CONFIG.certificateAvailableTime);
      setIsWebinarOver(now >= CONFIG.endTime);
    };
    checkTime();
    const interval = setInterval(checkTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !university.trim()) return;

    const newParticipant: Participant = {
      id: crypto.randomUUID(),
      name: name.trim(),
      university: university.trim(),
      registeredAt: new Date(),
    };

    setCurrentParticipant(newParticipant);
    setName('');
    setUniversity('');
  };

  const handleGetCertificateClick = () => {
    if (currentParticipant) {
      setIsSurveyOpen(true);
    }
  };

  const handleSurveySubmit = (rating: number, comment: string) => {
    setIsSurveyOpen(false);
    setIsCertificateOpen(true);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 min-h-screen">
      
      {/* Header */}
      <header className="bg-white rounded-xl shadow-md p-6 mb-8 flex flex-col items-center text-center border-b-4 border-blue-600">
        <img src={IMAGES.universityLogo} alt="لوگوی دانشگاه تربیت مدرس" className="w-20 h-20 object-contain mb-4" />
        <h2 className="text-xl font-bold text-blue-900 font-formal">مرکز تحقیقات سلامت و سبک زندگی</h2>
        <p className="text-md text-gray-600">دانشگاه تربیت مدرس</p>
        <p className="mt-2 text-lg font-semibold text-blue-700">برگزار می‌کند:</p>
      </header>

      {/* Hero Section */}
      <section className="hero-pattern text-white text-center rounded-xl shadow-lg p-8 sm:p-12 mb-8 border border-slate-700">
        <h1 className="text-2xl md:text-4xl font-extrabold leading-tight mb-4">
          کارگاه سه روزه روش تحقیق کیفی (گرندد تئوری)
        </h1>
        <p className="text-lg md:text-xl text-blue-200 font-medium mt-2 bg-slate-800/50 inline-block px-4 py-1 rounded-full">
          ویژه دانشجویان دکتری و اعضای هیأت علمی علوم پزشکی
        </p>
        
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href={LINKS.poster} 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg"
          >
            <Download className="ml-2 w-5 h-5" />
            دانلود پوستر کارگاه
          </a>
        </div>
      </section>

      {/* Countdown */}
      <Countdown />

      {/* Main Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Info Card */}
          <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-blue-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <Calendar className="ml-2 text-blue-500" />
              اطلاعات برگزاری
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-50 p-2 rounded-lg ml-3">
                    <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700">شنبه ۶ تا دوشنبه ۸ دی ماه ۱۴۰۴</p>
                  <p className="text-sm text-gray-500 mt-1">ساعت ۹:۰۰ الی ۱۲:۰۰</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-50 p-2 rounded-lg ml-3">
                    <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700">به‌صورت مجازی</p>
                  <p className="text-sm text-gray-500">از طریق پلتفرم BBB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Presenters Card */}
          <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-indigo-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <User className="ml-2 text-indigo-500" />
              ارائه‌دهنده
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-center sm:text-right">
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-3">
                  <img 
                    src={IMAGES.drMohammadi} 
                    alt="دکتر عیسی محمدی" 
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                  />
                  <div>
                    <p className="font-bold text-gray-800">دکتر عیسی محمدی</p>
                    <p className="text-xs text-indigo-700 mt-1 font-semibold">استاد تمام دانشگاه تربیت مدرس</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-6">استاد برجسته روش‌شناسی تحقیق کیفی با تجربیات گسترده بین‌المللی.</p>
              </div>
            </div>
          </div>

          {/* FAQ Component */}
          <FAQ />
        </div>

        {/* Center & Right Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Topics Card */}
          <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <CheckCircle className="ml-2 text-green-500" />
              سرفصل‌های کارگاه
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۱. مبانی نظری و فلسفی رویکرد گراندد تئوری</span>
                    <span className="text-sm text-gray-600 block mt-1">(پارادایم‌های تحقیق کیفی، منطق داده‌محور)</span>
                </div>
              </li>
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۲. گردآوری و مدیریت داده‌ها</span>
                    <span className="text-sm text-gray-600 block mt-1">(مصاحبه عمیق، نمونه‌گیری نظری)</span>
                </div>
              </li>
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۳. تحلیل داده‌ها و تولید نظریه</span>
                    <span className="text-sm text-gray-600 block mt-1">(کدگذاری، شناسایی مقوله‌ها)</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Registration Section */}
          <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-orange-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <Award className="ml-2 text-orange-500" />
              ثبت نام و دریافت گواهی
            </h3>
            
            <div className="mb-6 p-4 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center">
                    <MessageSquareText className="w-5 h-5 text-teal-600 ml-2" />
                    <span className="text-sm font-semibold text-teal-900">نظرسنجی نهایی جهت بهبود کیفیت</span>
                </div>
                <a 
                  href={LINKS.externalSurvey}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-teal-600 text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap"
                >
                  ورود به نظرسنجی
                </a>
            </div>

            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center text-orange-800">
                        <CreditCard className="ml-2 w-5 h-5" />
                        <span className="font-bold">هزینه:</span>
                        <span className="mx-2 text-sm">دانشجویی ۳۰۰ / اساتید ۵۰۰</span>
                    </div>
                    <a href={LINKS.payment} target="_blank" className="bg-orange-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-orange-600 transition-colors shadow-sm text-sm">درگاه پرداخت</a>
                </div>
                <div className="mt-3 text-center pt-3 border-t border-orange-200">
                    <p className="text-xs text-gray-600">ارسال فیش به: <span className="font-bold text-blue-800 select-all" dir="ltr">hhlrctmu@gmail.com</span></p>
                </div>
            </div>

            {!currentParticipant ? (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="نام و نام خانوادگی" className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" required />
                  <input type="text" value={university} onChange={(e) => setUniversity(e.target.value)} placeholder="دانشگاه / سازمان" className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" required />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 shadow-md">ثبت نام و دریافت گواهی</button>
              </form>
            ) : (
              <div className="bg-blue-50 border-2 border-blue-100 rounded-xl p-6 text-center">
                  <UserCheck className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-blue-900 mb-4">{currentParticipant.name} عزیز؛ ثبت‌نام شما تایید شد.</h4>
                  <button onClick={handleGetCertificateClick} disabled={!canGetCertificate} className={`w-full py-4 rounded-xl font-bold transition-all shadow-md ${canGetCertificate ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500'}`}>
                    {canGetCertificate ? 'دریافت گواهی حضور' : (isWebinarOver ? 'در حال آماده‌سازی...' : 'فعال‌سازی پس از پایان کارگاه')}
                  </button>
                  <button onClick={() => setCurrentParticipant(null)} className="mt-4 text-gray-400 text-xs hover:underline">ویرایش اطلاعات یا ثبت‌نام جدید</button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modern Minimalist Footer */}
      <footer className="mt-16 mb-8 max-w-4xl mx-auto">
        <div className="bg-white/60 backdrop-blur-md border border-gray-100 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                <Info size={20} />
              </div>
              <p className="text-gray-600 text-sm font-medium">ارتباط با ما و پشتیبانی:</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              <a href="tel:02182884546" className="group flex items-center gap-2 hover:text-blue-600 transition-colors">
                <div className="bg-gray-50 group-hover:bg-blue-50 p-2 rounded-lg transition-colors">
                  <Phone size={18} className="text-gray-500 group-hover:text-blue-600" />
                </div>
                <span className="font-bold text-gray-700 group-hover:text-blue-900" dir="ltr">۰۲۱-۸۲۸۸۴۵۴۶</span>
              </a>

              <a href="mailto:hhlrctmu@gmail.com" className="group flex items-center gap-2 hover:text-blue-600 transition-colors">
                <div className="bg-gray-50 group-hover:bg-blue-50 p-2 rounded-lg transition-colors">
                  <Mail size={18} className="text-gray-500 group-hover:text-blue-600" />
                </div>
                <span className="font-bold text-gray-700 group-hover:text-blue-900 text-sm">hhlrctmu@gmail.com</span>
              </a>

              <a href={LINKS.website} target="_blank" rel="noreferrer" className="group flex items-center gap-2 hover:text-blue-600 transition-colors">
                <div className="bg-gray-50 group-hover:bg-blue-50 p-2 rounded-lg transition-colors">
                  <Globe size={18} className="text-gray-500 group-hover:text-blue-600" />
                </div>
                <span className="font-bold text-gray-700 group-hover:text-blue-900 text-sm" dir="ltr">crc.modares.ac.ir/crc</span>
              </a>
            </div>
          </div>
        </div>
        <p className="text-center text-gray-400 text-[10px] mt-6">تمامی حقوق برای مرکز تحقیقات سلامت و سبک زندگی محفوظ است.</p>
      </footer>

      {/* Modals */}
      <SurveyModal isOpen={isSurveyOpen} onClose={() => setIsSurveyOpen(false)} onSubmit={handleSurveySubmit} />
      <CertificateModal participant={currentParticipant} isOpen={isCertificateOpen} onClose={() => setIsCertificateOpen(false)} />
    </div>
  );
}

export default App;
