
import React, { useRef, useMemo } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Participant } from '../types';
import { IMAGES } from '../constants';

interface CertificateModalProps {
    participant: Participant | null;
    isOpen: boolean;
    onClose: () => void;
}

const toPersianDigits = (n: number | string): string => {
    return n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]);
};

const CertificateModal: React.FC<CertificateModalProps> = ({ participant, isOpen, onClose }) => {
    const certRef = useRef<HTMLDivElement>(null);

    // Generate a consistent certificate number based on participant ID or random
    const certDetails = useMemo(() => {
        if (!participant) return { number: '', date: '' };
        // Generate a random 4-digit number for the letter number
        const randomNum = Math.floor(1000 + Math.random() * 9000); 
        return {
            number: `۱۴۰۴/پ/${toPersianDigits(randomNum)}`,
            date: '۱۴۰۴/۱۰/۰۸'
        };
    }, [participant]);

    if (!isOpen || !participant) return null;

    const handleDownloadPNG = async () => {
        if (!certRef.current) return;
        try {
            const canvas = await html2canvas(certRef.current, { 
                scale: 3, // Higher quality
                useCORS: true, // Critical for loading external images like signature
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
                imageTimeout: 15000, // Wait longer for images
            });
            const link = document.createElement('a');
            link.download = `certificate-${participant.name}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (error) {
            console.error("Error generating certificate:", error);
            alert("مشکلی در دانلود گواهی پیش آمد. لطفاً مجددا تلاش کنید.");
        }
    };

    const handleDownloadPDF = async () => {
        if (!certRef.current) return;
        try {
            const canvas = await html2canvas(certRef.current, { 
                scale: 3, 
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                imageTimeout: 15000,
            });
            const imgData = canvas.toDataURL('image/png');
            // A4 landscape size approx
            const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width, canvas.height] });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`certificate-${participant.name}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("مشکلی در تولید PDF پیش آمد.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="relative w-full max-w-4xl">
                
                {/* Certificate Container */}
                <div 
                    id="certificate-container" 
                    ref={certRef}
                    className="bg-white text-slate-800 p-4 relative shadow-2xl mx-auto flex flex-col"
                    style={{ aspectRatio: '1.414 / 1', border: '1px solid #e2e8f0' }}
                >
                    {/* Inner Border Decoration */}
                    <div className="absolute top-[15px] left-[15px] right-[15px] bottom-[15px] border-4 border-double border-slate-300 pointer-events-none z-10"></div>
                    
                    {/* Corner Decorations (Optional visual flair) */}
                    <div className="absolute top-[12px] left-[12px] w-8 h-8 border-t-4 border-l-4 border-blue-800 z-10"></div>
                    <div className="absolute top-[12px] right-[12px] w-8 h-8 border-t-4 border-r-4 border-blue-800 z-10"></div>
                    <div className="absolute bottom-[12px] left-[12px] w-8 h-8 border-b-4 border-l-4 border-blue-800 z-10"></div>
                    <div className="absolute bottom-[12px] right-[12px] w-8 h-8 border-b-4 border-r-4 border-blue-800 z-10"></div>

                    <div className="relative z-20 flex flex-col items-center h-full justify-between p-10 md:p-14">
                        
                        {/* Header Section: Logo & Letter Info */}
                        <div className="w-full flex justify-between items-start mb-6">
                            {/* Letter Number (Top Left) */}
                            <div className="text-left font-sans text-sm md:text-base font-bold text-gray-800 leading-7">
                                <p>تاریخ: {certDetails.date}</p>
                                <p>شماره: {certDetails.number}</p>
                                <p>پیوست: ندارد</p>
                            </div>

                            {/* Logo (Top Right/Center visually handled by flex) */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 top-10">
                                <img 
                                    src={IMAGES.universityLogo} 
                                    alt="لوگوی دانشگاه تربیت مدرس" 
                                    className="w-20 h-20 md:w-24 md:h-24 object-contain" 
                                    crossOrigin="anonymous" 
                                />
                            </div>
                        </div>

                        {/* Title */}
                        <div className="text-center mt-12 mb-6">
                             <h2 className="text-xl font-bold text-gray-600 mb-2 font-formal">مرکز تحقیقات سلامت و سبک زندگی دانشگاه تربیت مدرس</h2>
                             <h1 className="font-formal text-3xl md:text-5xl text-blue-900 font-extrabold tracking-wide">گواهی شرکت در کارگاه</h1>
                        </div>
                        
                        {/* Body Text */}
                        <div className="w-full px-4 md:px-12">
                            <p className="text-lg md:text-2xl leading-loose text-justify text-gray-800 font-formal" style={{ direction: 'rtl', textAlignLast: 'center' }}>
                                بدینوسیله گواهی می‌شود سرکار خانم/جناب آقای <span className="font-bold text-blue-800 border-b-2 border-dotted border-blue-300 px-2 inline-block min-w-[150px] text-center">{participant.name}</span> از <span className="font-bold text-gray-900 px-1">{participant.university}</span>؛ 
                                در <b>"کارگاه تخصصی سه روزه روش تحقیق کیفی (گرندد تئوری)"</b> که به مدت ۹ ساعت آموزشی در تاریخ <b>۶ الی ۸ دی ماه ۱۴۰۴</b> توسط این مرکز برگزار گردید، حضور فعال داشته‌اند.
                            </p>
                        </div>

                        {/* Footer: Signatures */}
                        <div className="w-full mt-auto pt-8 flex justify-between items-end px-8 md:px-16">
                            <div className="text-center w-1/3">
                                {/* Optional: Add a QR code placeholder or second signature here if needed later */}
                            </div>
                            
                            <div className="text-center flex flex-col items-center w-1/3 relative">
                                {/* Signature Image - Optimized for loading */}
                                <div className="h-24 flex items-end justify-center mb-2 relative w-full">
                                    <img 
                                        src={IMAGES.signature} 
                                        alt="امضا" 
                                        className="h-full object-contain max-w-full"
                                        style={{ mixBlendMode: 'multiply' }} 
                                        crossOrigin="anonymous"
                                    />
                                </div>
                                <div className="border-t-2 border-gray-400 w-full pt-2">
                                    <p className="font-bold text-base md:text-lg text-gray-900 font-formal">دکتر عیسی محمدی</p>
                                    <p className="text-xs md:text-sm text-gray-600 font-bold">رییس مرکز تحقیقات سلامت و سبک زندگی</p>
                                    <p className="text-xs text-gray-500 mt-1">دانشگاه تربیت مدرس</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                        onClick={handleDownloadPNG} 
                        className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                    >
                         دانلود فایل (PNG)
                    </button>
                    <button 
                        onClick={handleDownloadPDF} 
                        className="bg-red-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-red-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                    >
                         دانلود فایل (PDF)
                    </button>
                    <button 
                        onClick={onClose} 
                        className="bg-gray-200 text-gray-700 font-bold py-3 px-8 rounded-xl hover:bg-gray-300 transition-colors shadow-sm"
                    >
                        بستن
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CertificateModal;
