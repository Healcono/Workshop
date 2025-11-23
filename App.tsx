
import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, CheckCircle, User, Award, ExternalLink, CreditCard, Lock, Download } from 'lucide-react';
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
  const [isWebinarStarted, setIsWebinarStarted] = useState(false);

  // Check time periodically to enable certificate buttons
  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      setCanGetCertificate(now >= CONFIG.certificateAvailableTime);
      setIsWebinarOver(now >= CONFIG.endTime);
      setIsWebinarStarted(now >= CONFIG.startTime);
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
        <h2 className="text-xl font-bold text-gray-800">مرکز تحقیقات سلامت و سبک زندگی</h2>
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
          {/* Resources Link */}
          {isWebinarOver ? (
             <a 
              href={LINKS.gamerApp} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-white text-blue-900 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <ExternalLink className="ml-2 w-5 h-5" />
              منابع کارگاه
            </a>
          ) : (
            <span className="inline-flex items-center justify-center bg-gray-600 text-gray-300 font-bold py-3 px-8 rounded-lg cursor-not-allowed opacity-80 border border-gray-500">
              <ExternalLink className="ml-2 w-5 h-5" />
              لینک منابع (پس از پایان کارگاه)
            </span>
          )}

          {/* Poster Download Link */}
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
                  <p className="font-semibold text-gray-700">شنبه ۲۲ تا دوشنبه ۲۴ آذر ماه ۱۴۰۴</p>
                  <p className="text-sm text-gray-500 mt-1">ساعت ۹:۰۰ الی ۱۲:۰۰</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-50 p-2 rounded-lg ml-3">
                    <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700">به‌صورت مجازی</p>
                  <p className="text-sm text-gray-500">از طریق پلتفرم Google Meet</p>
                </div>
              </div>
            </div>
            
            {isWebinarStarted ? (
              <a 
                href={LINKS.googleMeet} 
                target="_blank" 
                rel="noreferrer"
                className="mt-6 w-full inline-flex justify-center items-center text-lg font-bold text-white py-3 px-8 rounded-lg transition-all transform hover:scale-105 bg-blue-600 hover:bg-blue-700 shadow-md"
              >
                🔗 ورود به کارگاه
              </a>
            ) : (
              <span 
                className="mt-6 w-full inline-flex justify-center items-center text-lg font-bold text-gray-500 py-3 px-8 rounded-lg bg-gray-200 cursor-not-allowed shadow-inner"
              >
                <Lock className="ml-2 w-5 h-5" />
                ورود به کارگاه (فعال‌سازی: ۲۲ آذر)
              </span>
            )}
          </div>

          {/* Presenters Card */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-all hover:translate-y-[-5px] hover:shadow-xl border-t-4 border-indigo-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <User className="ml-2 text-indigo-500" />
              ارائه‌دهنده
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                <p className="font-bold text-gray-800 text-lg">دکتر عیسی محمدی</p>
                <p className="text-sm text-indigo-800 mt-1">استاد روش تحقیق کیفی دانشگاه تربیت مدرس</p>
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
                        (مصاحبه عمیق، مشاهده، نمونه‌گیری نظری، اشباع نظری، مستندسازی)
                    </span>
                </div>
              </li>
              <li className="flex items-start bg-green-50 p-3 rounded-lg">
                <span className="text-green-600 ml-3 text-xl mt-1">✅</span>
                <div>
                    <span className="font-bold block text-gray-800">۳. تحلیل داده‌ها و تولید نظریه</span>
                    <span className="text-sm text-gray-600 block mt-1 leading-relaxed">
                        (شناسایی مقوله‌ها، ساخت مدل مفهومی، یکپارچه‌سازی یافته‌ها و نوشتن روایت نظری)
                    </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Registration Card */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-all hover:translate-y-[-5px] hover:shadow-xl border-t-4 border-orange-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-4 pb-2 border-b border-gray-100">
              <Award className="ml-2 text-orange-500" />
              ثبت نام و دریافت گواهی حضور
            </h3>
            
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
                    className="block w-full bg-white border-2 border-orange-500 text-orange-600 font-bold py-2 px-4 rounded-lg hover:bg-orange-500 hover:text-white transition-colors text-center"
                >
                    لینک پرداخت
                </a>
            </div>

            <form onSubmit={handleRegister} className="space-y-4 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="نام و نام خانوادگی" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow" 
                  required 
                />
                <input 
                  type="text" 
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="نام دانشگاه یا سازمان" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow" 
                  required 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors text-lg shadow-md"
              >
                ثبت نام
              </button>
            </form>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">لیست شرکت‌کنندگان:</h4>
              <div className="max-h-48 overflow-y-auto bg-gray-50 p-3 rounded-lg border border-gray-200">
                {participants.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">هنوز کسی ثبت‌نام نکرده است.</p>
                ) : (
                  <ul className="space-y-2">
                    {participants.map((p) => (
                      <li key={p.id} className="bg-white p-3 rounded-md shadow-sm flex justify-between items-center border border-gray-100">
                        <span className="font-medium text-gray-700">{p.name} <span className="text-xs text-gray-500 font-normal">({p.university})</span></span>
                        {canGetCertificate ? (
                          <button 
                            onClick={() => handleGetCertificateClick(p)}
                            className="bg-blue-600 text-white text-sm font-bold py-1 px-3 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                          >
                            دریافت گواهی
                          </button>
                        ) : (
                           <button 
                            disabled
                            className="bg-gray-300 text-gray-500 text-sm font-bold py-1 px-3 rounded-md cursor-not-allowed"
                          >
                            ...در انتظار
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {!canGetCertificate && (
                <p className="text-sm text-blue-600 mt-3 bg-blue-50 p-2 rounded border border-blue-100">
                  ℹ️ توجه: امکان دریافت گواهی حضور ۱۵ دقیقه بعد از پایان کارگاه فعال خواهد شد.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center mt-12 pt-8 border-t border-gray-200 text-gray-600">
        <p className="text-md mb-2">در صورت نیاز به اطلاعات بیشتر، با ما در تماس باشید:</p>
        <p className="text-lg font-semibold text-gray-800" style={{ direction: 'ltr' }}>📞 021-82884546</p>
      </footer>

      {/* Modals */}
      <SurveyModal 
        isOpen={isSurveyOpen} 
        onClose={() => setIsSurveyOpen(false)} 
        onSubmit={handleSurveySubmit} 
      />
      <CertificateModal 
        isOpen={isCertificateOpen} 
        onClose={() => setIsCertificateOpen(false)} 
        participant={currentParticipant} 
      />
    </div>
  );
}

export default App;
