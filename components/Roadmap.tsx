
import React from 'react';

const Roadmap: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-blue-400 font-semibold mb-2">WARRIOR ROADMAP</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">LỘ TRÌNH <span className="text-blue-500">30 BUỔI HỌC</span></h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto italic">"Lộ trình học bài bản từ chiến lược đến thực thi, tối ưu đa kênh cho các Marketer thực chiến."</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#111827]/60 p-8 rounded-2xl border border-gray-800/70 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
              Đối với các buổi đã đào tạo:
            </h3>
            <p className="text-gray-400">Học qua nền tảng e-learning và được BTC Take Care giải đáp thắc mắc và câu hỏi mỗi tuần.</p>
          </div>
          <div className="bg-[#111827]/60 p-8 rounded-2xl border border-gray-800/70 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
              Đối với các buổi chưa đào tạo:
            </h3>
            <p className="text-gray-400">Học trực tiếp qua Zoom, hỏi đáp chuyên sâu với giảng viên và có record.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
