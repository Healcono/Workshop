import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Participant } from '../types';
import { IMAGES } from '../constants';

interface CertificateModalProps {
    participant: Participant | null;
    isOpen: boolean;
    onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({ participant, isOpen, onClose }) => {
    const certRef = useRef<HTMLDivElement>(null);

    if (!isOpen || !participant) return null;

    const handleDownloadPNG = async () => {
        if (!certRef.current) return;
        const canvas = await html2canvas(certRef.current, { 
            scale: 3, 
            useCORS: true, 
            backgroundColor: '#ffffff'
        });
        const link = document.createElement('a');
        link.download = `certificate-${participant.name}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    const handleDownloadPDF = async () => {
        if (!certRef.current) return;
        const canvas = await html2canvas(certRef.current, { 
            scale: 3, 
            useCORS: true, 
            backgroundColor: '#ffffff'
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width, canvas.height] });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`certificate-${participant.name}.pdf`);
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
                    {/* Inner Border Decoration (Simulating the original ::before) */}
                    <div className="absolute top-[10px] left-[10px] right-[10px] bottom-[10px] border-2 border-slate-200 pointer-events-none z-10"></div>

                    <div className="relative z-20 flex flex-col items-center h-full justify-between p-8 md:p-12">
                        
                        {/* Header */}
                        <div className="flex flex-col items-center">
                            <img 
                                src={IMAGES.universityLogo} 
                                alt="لوگوی دانشگاه تربیت مدرس" 
                                className="w-24 h-24 object-contain mb-4" 
                                crossOrigin="anonymous" 
                            />
                        </div>

                        {/* Title */}
                        <h1 className="font-formal text-3xl md:text-4xl mt-2 mb-8 text-gray-800 font-bold">گواهی شرکت</h1>
                        
                        {/* Body Text */}
                        <p className="text-lg md:text-xl leading-10 text-center max-w-3xl text-gray-700">
                            گواهی می‌شود <span className="font-bold text-blue-700 px-2">{participant.name}</span> از <span className="font-bold px-2">{participant.university}</span> در <b>"کارگاه سه روزه روش تحقیق کیفی (گرندد تئوری)"</b> که به مدت ۹ ساعت توسط مرکز تحقیقات سلامت و سبک زندگی دانشگاه تربیت مدرس در تاریخ <b>۲۲ الی ۲۴ آذر ماه ۱۴۰۴</b> برگزار گردید، مشارکت فعال داشته‌اند.
                        </p>

                        {/* Footer */}
                        <div className="w-full mt-auto pt-12 flex justify-between items-end px-4 sm:px-12">
                            <div className="text-center text-sm text-gray-600">
                                <p className="font-semibold">تاریخ صدور: ۲۴ آذر ۱۴۰۴</p>
                            </div>
                            <div className="text-center flex flex-col items-center">
                                <img 
                                    src={IMAGES.signature} 
                                    alt="امضا" 
                                    className="h-20 object-contain mb-[-10px]" 
                                    crossOrigin="anonymous" 
                                />
                                <p className="font-semibold text-base text-gray-900">دکتر عیسی محمدی</p>
                                <p className="text-xs text-gray-600 mt-1">رییس مرکز تحقیقات سلامت و سبک زندگی</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                        onClick={handleDownloadPNG} 
                        className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                    >
                        دانلود گواهی (PNG)
                    </button>
                    <button 
                        onClick={handleDownloadPDF} 
                        className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition-colors shadow-md"
                    >
                        دانلود گواهی (PDF)
                    </button>
                    <button 
                        onClick={onClose} 
                        className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700 transition-colors shadow-md"
                    >
                        بستن
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CertificateModal;