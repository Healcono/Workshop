
import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, CheckCircle, User, Award, ExternalLink, CreditCard, Lock, Download, Mail, MessageSquareText } from 'lucide-react';
import Countdown from './components/Countdown';
import SurveyModal from './components/SurveyModal';
import CertificateModal from './components/CertificateModal';
import { Participant } from './types';
import { CONFIG, IMAGES, LINKS } from './constants';

function App() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [name, setName] = useState('');
  const [university, setUniversity] = useState('');
  const [isSurveyOpen, setIsSurveyOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [currentParticipant, setCurrentParticipant] = useState<Participant | null>(null);
  const [canGetCertificate, setCanGetCertificate] = useState(false);
  const [isWebinarOver, setIsWebinarOver] = useState(false);

  // Check time periodically to enable certificate buttons
  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      setCanGetCertificate(now >= CONFIG.certificateAvailableTime);
      setIsWebinarOver(now >= CONFIG.endTime);
    };
    checkTime();
    const interval = setInterval(checkTime, 10000); // Check every 10s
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

    setParticipants((prev) => [newParticipant, ...prev]);
    setName('');
    setUniversity('');
  };

  const handleGetCertificateClick = (participant: Participant) => {
    setCurrentParticipant(participant);
    setIsSurveyOpen(true);
  };

  const handleSurveySubmit = (rating: number, comment: string) => {
    console.log('Survey submitted:', { participant: currentParticipant?.name, rating, comment });
    setIsSurveyOpen(false);
    setIsCertificateOpen(true);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 min-h-screen">
      
      {/* Header */}
      <header className="bg-white rounded-xl shadow-md p-6 mb-8 flex flex-col items-center text-center">
        <img src={IMAGES.universityLogo} alt="لوگوی دانشگاه تربیت مدرس" className="w-20 h-20 object-contain mb-4" />
        <h2 className="text-xl font-bold text-blue-900">مرکز تحقیقات سلامت و سبک زندگی</h2>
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
        
        {/* Left Column (Details) */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Info Card */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-all hover:translate-y-[-5px] hover:shadow-xl border-t-4 border-blue-500">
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
                  <p className="text-sm text-gray-500">از طریق پلتفرم BBB (BigBlueButton)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Presenters Card */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-all hover:translate-y-[-5px] hover:shadow-xl border-t-4 border-indigo-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <User className="ml-2 text-indigo-500" />
              ارائه‌دهنده
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-3">
                  <img 
                    src={IMAGES.drMohammadi} 
                    alt="دکتر عیسی محمدی" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                  <div className="text-center sm:text-right">
                    <p className="font-bold text-gray-800 text-lg">دکتر عیسی محمدی</p>
                    <p className="text-sm text-indigo-800 mt-1 font-semibold">عضو هیات علمی دانشگاه تربیت مدرس</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 text-justify leading-7">
                  دکتر عیسی محمدی از استادان برجسته پرستاری در دانشگاه تربیت مدرس است که با انتشار ده‌ها مقاله علمی و مشارکت فعال در پژوهش‌های ملی، نقش مهمی در توسعه دانش پرستاری و ارتقای کیفیت مراقبت ایفا کرده است. حوزه‌های اصلی فعالیت او شامل مراقبت‌های پرستاری، سلامت روان و تجربه زیسته بیماران است.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center & Right Column (Content & Registration) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Topics Card */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-all hover:translate-y-[-5px] hover:shadow-xl border-t-4 border-green-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <CheckCircle className="ml-2 text-green-500" />
              سرفصل‌های کارگاه
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۱. مبانی نظری و فلسفی پژوهش کیفی با رویکرد گراندد تئوری</span>
                    <span className="text-sm text-gray-600 block mt-1 leading-relaxed">
                        (پارادایم‌های تحقیق کیفی، منطق داده‌محور، نقش پژوهشگر، انواع گراندد تئوری)
                    </span>
                </div>
              </li>
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۲. فرایند گردآوری و مدیریت داده‌ها در مطالعات گراندد تئوری</span>
                    <span className="text-sm text-gray-600 block mt-1 leading-relaxed">
                        (مصاحبه عمیق، مشاهده، نمونه‌گیری نظری، اشباع نظری)
                    </span>
                </div>
              </li>
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۳. تحلیل داده‌ها و تولید نظریه</span>
                    <span className="text-sm text-gray-600 block mt-1 leading-relaxed">
                        (شناسایی مقوله‌ها، ساخت مدل مفهومی، یکپارچه‌سازی یافته‌ها)
                    </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Registration & Feedback Card */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-all hover:translate-y-[-5px] hover:shadow-xl border-t-4 border-orange-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <Award className="ml-2 text-orange-500" />
              ثبت نام و نظرسنجی نهایی
            </h3>
            
            {/* Feedback Link (Prominent Section) */}
            <div className="mb-8 p-5 bg-teal-50 border-2 border-teal-200 rounded-xl">
                <div className="flex items-center mb-3">
                  <MessageSquareText className="w-6 h-6 text-teal-600 ml-2" />
                  <h4 className="font-bold text-teal-900 text-lg">نظرسنجی نهایی کارگاه</h4>
                </div>
                <p className="text-teal-800 mb-4 text-sm leading-6">
                  لطفاً پس از پایان کارگاه، با کلیک بر روی دکمه زیر، نظرات خود را جهت بهبود کیفیت دوره‌های آتی ثبت نمایید.
                </p>
                <a 
                  href={LINKS.externalSurvey}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full bg-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-700 transition-colors shadow-md"
                >
                  <ExternalLink className="ml-2 w-4 h-4" />
                  ورود به فرم نظرسنجی
                </a>
            </div>

            {/* Cost & Payment Info */}
            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 mb-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <CreditCard className="ml-2 w-5 h-5 text-orange-600" />
                    هزینه ثبت‌نام:
                </h4>
                <ul className="space-y-2 text-sm sm:text-base text-gray-700 mb-4 pr-4 list-disc">
                    <li>دانشجویان: <strong>۳۰۰ هزار تومان</strong></li>
                    <li>اعضای هیأت علمی: <strong>۵۰۰ هزار تومان</strong></li>
                </ul>
                <a 
                    href={LINKS.payment} 
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full bg-white border-2 border-orange-500 text-orange-600 font-bold py-2 px-4 rounded-lg hover:bg-orange-500 hover:text-white transition-colors text-center"
                >
                    لینک پرداخت
                </a>
                <div className="mt-4 text-sm text-gray-700 text-center border-t border-orange-200 pt-3">
                    <p className="font-bold text-red-600 mb-1">توجه مهم:</p>
                    <p>ارسال فیش پرداختی به ایمیل زیر برای دریافت لینک کلاس الزامی است:</p>
                    <p className="font-mono font-bold text-lg mt-1 select-all" dir="ltr">hhlrctmu@gmail.com</p>
                </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-4 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="نام و نام خانوادگی" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow bg-white text-gray-900" 
                  required 
                />
                <input 
                  type="text" 
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="نام دانشگاه یا سازمان" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow bg-white text-gray-900" 
                  required 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors text-lg shadow-md"
              >
                ثبت نام
              </button>
            </form>

            {/* Participants List */}
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">لیست شرکت‌کنندگان:</h4>
              <div className="max-h-48 overflow-y-auto bg-gray-50 p-3 rounded-lg border border-gray-200">
                <ul className="space-y-2 text-gray-700">
                  {participants.length === 0 ? (
                    <li className="text-gray-500 text-center py-2">هنوز کسی ثبت‌نام نکرده است.</li>
                  ) : (
                    participants.map((p) => (
                      <li key={p.id} className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center border border-gray-100">
                        <span>{p.name} <span className="text-sm text-gray-500">({p.university})</span></span>
                        <button 
                          onClick={() => handleGetCertificateClick(p)}
                          disabled={!canGetCertificate}
                          className={`text-sm font-bold py-1 px-3 rounded-md transition-colors ${
                            canGetCertificate 
                              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {canGetCertificate ? 'دریافت گواهی' : (isWebinarOver ? '...محاسبه' : '...در انتظار')}
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
              {!canGetCertificate && (
                <p className="text-sm text-blue-600 mt-2 flex items-center">
                   <Lock className="w-4 h-4 ml-1" />
                   توجه: امکان دریافت گواهی حضور ۱۵ دقیقه بعد از پایان کارگاه فعال خواهد شد.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center mt-12 pt-6 border-t border-gray-200">
        <p className="text-md mb-2 text-gray-600">در صورت نیاز به اطلاعات بیشتر، با ما در تماس باشید:</p>
        <div className="flex flex-col items-center gap-2">
            <p className="text-lg font-semibold text-gray-800" style={{ direction: 'ltr' }}>📞 021-82884546</p>
            <p className="text-lg font-semibold text-gray-800 flex items-center justify-center gap-2" style={{ direction: 'ltr' }}>
              <span>hhlrctmu@gmail.com</span>
              <Mail className="w-4 h-4" />
            </p>
        </div>
      </footer>

      {/* Modals */}
      <SurveyModal 
        isOpen={isSurveyOpen} 
        onClose={() => setIsSurveyOpen(false)} 
        onSubmit={handleSurveySubmit} 
      />
      
      <CertificateModal 
        participant={currentParticipant} 
        isOpen={isCertificateOpen} 
        onClose={() => setIsCertificateOpen(false)} 
      />
    </div>
  );
}

export default App;
