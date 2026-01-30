
import React from 'react';

const LightningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
    </svg>
);

const Hero: React.FC<{ onRegisterClick: () => void }> = ({ onRegisterClick }) => {
    return (
        <section className="py-24 md:py-32 text-center relative">
            <div className="container mx-auto px-6 z-10">
                <div className="inline-flex items-center bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-full px-4 py-1 text-sm mb-6">
                    <LightningIcon />
                    HỆ SINH THÁI ĐÀO TẠO ELITE AFFILIATE 2025
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4">
                    <span className="block text-gray-300">CHIẾN BINH</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">AFFILIATE MARKETING</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-8">
                    Chinh phục mọi nền tảng, bứt phá thu nhập và trở thành Marketer Affiliate hàng đầu năm 2025.
                    <br />
                    KHOÁ HỌC HYBRID: Kết hợp Online Trực tiếp qua Zoom + E-learning giúp bạn chủ động trong công việc.
                </p>
                <button
                  onClick={onRegisterClick}
                  className="bg-blue-600 text-white font-bold py-4 px-10 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/30"
                >
                    Bắt Đầu Hành Trình
                </button>
            </div>
        </section>
    );
};

export default Hero;
