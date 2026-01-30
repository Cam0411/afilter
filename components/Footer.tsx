
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="border-t border-gray-800/50">
            <div className="container mx-auto px-6 py-8 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} Chiến Binh Affiliate. All rights reserved.</p>
                <p className="text-sm mt-2">Xây dựng bởi các chuyên gia Marketing hàng đầu.</p>
            </div>
        </footer>
    );
};

export default Footer;
