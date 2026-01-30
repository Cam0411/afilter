
import React from 'react';

const Logo = () => (
    <div className="flex items-center space-x-2">
        <div className="bg-white text-[#0a0f1f] font-bold text-xl w-10 h-10 flex items-center justify-center rounded-md">
            W
        </div>
        <div className="flex flex-col">
            <span className="font-bold text-white leading-tight">CHIẾN BINH</span>
            <span className="text-xs text-gray-400 leading-tight">AFFILIATE</span>
        </div>
    </div>
);


const Header: React.FC<{ onRegisterClick: () => void }> = ({ onRegisterClick }) => {
    const navItems = ['Triết lý', 'Lộ trình', 'Chuyên gia', 'Trợ giá'];

    return (
        <header className="sticky top-0 z-50 bg-[#0a0f1f]/80 backdrop-blur-lg border-b border-gray-800/50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Logo />
                <nav className="hidden md:flex items-center space-x-8">
                    {navItems.map((item) => (
                        <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                            {item}
                        </a>
                    ))}
                </nav>
                <button
                  onClick={onRegisterClick}
                  className="bg-white text-[#0a0f1f] font-bold py-2 px-6 rounded-full hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105"
                >
                    Đăng Ký Ngay
                </button>
            </div>
        </header>
    );
};

export default Header;
