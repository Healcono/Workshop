
import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface SurveyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (rating: number, comment: string) => void;
}

const SurveyModal: React.FC<SurveyModalProps> = ({ isOpen, onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [hoverRating, setHoverRating] = useState(0);

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (rating === 0) {
            alert('لطفاً به کارگاه امتیاز دهید.');
            return;
        }
        onSubmit(rating, comment);
        // Reset state
        setRating(0);
        setComment('');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-lg transform transition-all">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 text-center">نظرسنجی کارگاه</h3>
                <p className="text-center text-gray-600 mb-6">لطفاً قبل از دریافت گواهی، نظر خود را ثبت کنید.</p>
                
                <div className="space-y-6">
                    <div className="flex flex-col items-center">
                        <label className="font-semibold text-gray-700 mb-2">امتیاز شما به این کارگاه:</label>
                        <div className="flex flex-row-reverse gap-1">
                            {[5, 4, 3, 2, 1].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    className="focus:outline-none transition-transform hover:scale-110"
                                >
                                    <Star 
                                        size={36} 
                                        className={`${(hoverRating || rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="feedback" className="font-semibold text-gray-700 block mb-2">نظر شما (اختیاری):</label>
                        <textarea 
                            id="feedback"
                            rows={3} 
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none" 
                            placeholder="اینجا بنویسید..."
                        />
                    </div>
                </div>

                <div className="mt-8 flex justify-center gap-4">
                     <button 
                        onClick={onClose}
                        className="bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        انصراف
                    </button>
                    <button 
                        onClick={handleSubmit}
                        className="bg-blue-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
                    >
                        ثبت نظر و نمایش گواهی
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SurveyModal;
