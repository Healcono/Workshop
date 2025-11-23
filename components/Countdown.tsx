
import React, { useState, useEffect } from 'react';
import { CONFIG } from '../constants';

const toPersianDigits = (n: number | string): string => {
    return n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]);
};

const Countdown: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);
    const [isFinished, setIsFinished] = useState(false);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const target = CONFIG.startTime;
            const difference = target.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
                setIsFinished(false);
            } else {
                setTimeLeft(null);
                setIsFinished(true);
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, []);

    if (isFinished) {
        return (
            <div className="bg-white rounded-xl shadow-md p-6 mb-8 text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">وضعیت کارگاه</h3>
                <p className="text-2xl font-bold text-blue-600 mt-4">کارگاه آغاز شده است!</p>
            </div>
        );
    }

    if (!timeLeft) return null;

    return (
        <section className="bg-white rounded-xl shadow-md p-6 mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">زمان باقی‌مانده تا شروع کارگاه</h3>
            <div className="flex justify-center items-center space-x-2 md:space-x-4 space-x-reverse text-gray-800">
                <div className="text-center bg-gray-100 p-4 rounded-lg w-20 md:w-24">
                    <div className="text-4xl md:text-5xl font-bold text-blue-800">{toPersianDigits(timeLeft.days)}</div>
                    <div className="text-sm mt-1 text-gray-600">روز</div>
                </div>
                <div className="text-center bg-gray-100 p-4 rounded-lg w-20 md:w-24">
                    <div className="text-4xl md:text-5xl font-bold text-blue-800">{toPersianDigits(timeLeft.hours.toString().padStart(2, '0'))}</div>
                    <div className="text-sm mt-1 text-gray-600">ساعت</div>
                </div>
                <div className="text-center bg-gray-100 p-4 rounded-lg w-20 md:w-24">
                    <div className="text-4xl md:text-5xl font-bold text-blue-800">{toPersianDigits(timeLeft.minutes.toString().padStart(2, '0'))}</div>
                    <div className="text-sm mt-1 text-gray-600">دقیقه</div>
                </div>
                <div className="text-center bg-gray-100 p-4 rounded-lg w-20 md:w-24">
                    <div className="text-4xl md:text-5xl font-bold text-blue-800">{toPersianDigits(timeLeft.seconds.toString().padStart(2, '0'))}</div>
                    <div className="text-sm mt-1 text-gray-600">ثانیه</div>
                </div>
            </div>
        </section>
    );
};

export default Countdown;
