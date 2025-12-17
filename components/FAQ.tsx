
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs: FAQItem[] = [
        {
            question: "آیا گواهی صادره معتبر است؟",
            answer: "بله، این گواهی مستقیماً توسط مرکز تحقیقات سلامت و سبک زندگی دانشگاه تربیت مدرس صادر شده است."
        },
        {
            question: "لینک ورود به کلاس چه زمانی ارسال می‌شود؟",
            answer: "بلافاصله پس از تایید فیش واریزی توسط واحد مالی، لینک کلاس و راهنمای ورود به ایمیل ثبت‌نامی شما ارسال خواهد شد."
        },
        {
            question: "آیا فیلم جلسات ضبط می‌شود؟",
            answer: "بله، فیلم تمامی جلسات ضبط شده و تا یک ماه پس از پایان دوره جهت بازبینی در اختیار شرکت‌کنندگان قرار می‌گیرد."
        },
        {
            question: "پیش‌نیاز شرکت در این کارگاه چیست؟",
            answer: "آشنایی مقدماتی با مفاهیم تحقیق کیفی توصیه می‌شود، اما سرفصل‌ها به گونه‌ای طراحی شده که از پایه تا پیشرفته را پوشش دهد."
        }
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-purple-500">
            <h3 className="flex items-center font-bold text-xl text-gray-800 mb-6 pb-2 border-b border-gray-100">
                <HelpCircle className="ml-2 text-purple-500" />
                سوالات متداول (FAQ)
            </h3>
            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-100 rounded-lg overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full flex justify-between items-center p-4 text-right bg-gray-50 hover:bg-purple-50 transition-colors"
                        >
                            <span className="font-semibold text-gray-700 text-sm">{faq.question}</span>
                            {openIndex === index ? <ChevronUp size={18} className="text-purple-600" /> : <ChevronDown size={18} className="text-gray-400" />}
                        </button>
                        {openIndex === index && (
                            <div className="p-4 bg-white text-sm text-gray-600 leading-7 animate-in slide-in-from-top-2 duration-200">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
