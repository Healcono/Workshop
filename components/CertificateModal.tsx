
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
                scale: 2, // Good quality
                useCORS: true, 
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
                imageTimeout: 15000,
                // Force dimensions to ensure desktop layout capture even on mobile
                windowWidth: 1200, 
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
                scale: 2, 
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                imageTimeout: 15000,
                windowWidth: 1200,
            });
            const imgData = canvas.toDataURL('image/png');
            // A4 landscape size approx (297mm x 210mm)
            const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`certificate-${participant.name}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("مشکلی در تولید PDF پیش آمد.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4 overflow-y-auto">
            {/* Added overflow-x-auto to allow scrolling on mobile while keeping certificate fixed width */}
            <div className="relative w-full max-w-6xl overflow-x-auto text-center">
                
                {/* Certificate Container - FIXED SIZE to prevent jumbled lines on resize */}
                <div 
                    id="certificate-container" 
                    ref={certRef}
                    className="bg-white text-slate-800 relative shadow-2xl mx-auto flex flex-col items-center select-none"
                    style={{ 
                        width: '1000px', 
                        height: '707px', // Aspect ratio ~1.414 (A4 Landscape)
                        minWidth: '1000px',
                        padding: '0'
                    }}
                >
                    {/* Inner Border Decoration */}
                    <div className="absolute inset-[20px] border-[3px] border-double border-slate-300 pointer-events-none z-10"></div>
                    
                    {/* Corner Decorations */}
                    <div className="absolute top-[18px] left-[18px] w-6 h-6 border-t-[3px] border-l-[3px] border-blue-900 z-10"></div>
                    <div className="absolute top-[18px] right-[18px] w-6 h-6 border-t-[3px] border-r-[3px] border-blue-900 z-10"></div>
                    <div className="absolute bottom-[18px] left-[18px] w-6 h-6 border-b-[3px] border-l-[3px] border-blue-900 z-10"></div>
                    <div className="absolute bottom-[18px] right-[18px] w-6 h-6 border-b-[3px] border-r-[3px] border-blue-900 z-10"></div>

                    {/* Content Wrapper */}
                    <div className="relative z-20 flex flex-col h-full w-full px-20 py-12 justify-between">
                        
                        {/* Header Section */}
                        <div className="w-full flex justify-between items-start">
                            {/* Letter Info (Left) */}
                            <div className="text-right font-sans text-sm font-bold text-gray-700 leading-6 w-1/3">
                                <p>تاریخ: {certDetails.date}</p>
                                <p>شماره: {certDetails.number}</p>
                                <p>پیوست: ندارد</p>
                            </div>

                            {/* Logo (Center - Positioned Absolute) */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 top-10">
                                <img 
                                    src={IMAGES.universityLogo} 
                                    alt="لوگوی دانشگاه" 
                                    className="w-20 h-20 object-contain" 
                                    crossOrigin="anonymous" 
                                />
                            </div>

                             {/* Spacer for symmetry */}
                            <div className="w-1/3"></div>
                        </div>

                        {/* Title */}
                        <div className="text-center mt-6">
                             <h2 className="text-lg font-bold text-gray-500 font-formal mb-2">مرکز تحقیقات سلامت و سبک زندگی دانشگاه تربیت مدرس</h2>
                             <h1 className="font-formal text-4xl text-blue-900 font-extrabold tracking-wide">گواهی شرکت در کارگاه</h1>
                        </div>
                        
                        {/* Body Text */}
                        <div className="w-full mt-4">
                            <p className="text-xl leading-[2.8] text-justify font-formal text-gray-800" style={{ direction: 'rtl', textAlignLast: 'center' }}>
                                بدینوسیله گواهی می‌شود سرکار خانم/جناب آقای <span className="font-bold text-blue-800 border-b-2 border-dotted border-blue-300 px-3 inline-block min-w-[180px] text-center">{participant.name}</span> از <span className="font-bold text-gray-900 px-2">{participant.university}</span>؛ 
                                در <b>"کارگاه تخصصی سه روزه روش تحقیق کیفی (گرندد تئوری)"</b> که به مدت ۹ ساعت آموزشی در تاریخ <b>۶ الی ۸ دی ماه ۱۴۰۴</b> توسط این مرکز برگزار گردید، حضور فعال داشته‌اند.
                            </p>
                        </div>

                        {/* Footer: Signatures */}
                        <div className="w-full flex justify-between items-end mt-4 px-8">
                            {/* Left Side (Empty or QR) */}
                            <div className="w-1/3 text-center"></div>
                            
                            {/* Center/Right Side (Signature) */}
                            <div className="w-1/3 flex flex-col items-center relative">
                                {/* Signature Image */}
                                <div className="h-20 w-full flex items-end justify-center mb-[-15px] z-20">
                                    <img 
                                        src={IMAGES.signature} 
                                        alt="امضا" 
                                        className="h-full object-contain"
                                        style={{ mixBlendMode: 'multiply' }} 
                                        crossOrigin="anonymous"
                                    />
                                </div>
                                {/* Name and Title */}
                                <div className="border-t-2 border-gray-400 w-48 pt-2 text-center z-30 bg-white/0">
                                    <p className="font-bold text-base text-gray-900 font-formal">دکتر عیسی محمدی</p>
                                    <p className="text-xs font-bold text-gray-600">رییس مرکز تحقیقات سلامت و سبک زندگی</p>
                                    <p className="text-[10px] text-gray-500 mt-0.5">دانشگاه تربیت مدرس</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-4 justify-center items-center sticky left-0 right-0">
                    <button 
                        onClick={handleDownloadPNG} 
                        className="bg-blue-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-blue-700 transition-colors shadow-md flex items-center gap-2 text-sm"
                    >
                         دانلود فایل (PNG)
                    </button>
                    <button 
                        onClick={handleDownloadPDF} 
                        className="bg-red-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-red-700 transition-colors shadow-md flex items-center gap-2 text-sm"
                    >
                         دانلود فایل (PDF)
                    </button>
                    <button 
                        onClick={onClose} 
                        className="bg-gray-200 text-gray-700 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                        بستن
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CertificateModal;
