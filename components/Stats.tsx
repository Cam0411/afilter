
import React from 'react';

const statsData = [
    { value: '95%', title: 'HOA HỒNG HẤP DẪN', description: 'Cơ hội nhận hoa hồng lên tới 95% - cao nhất thị trường, tối đa hóa lợi nhuận của bạn.' },
    { value: '20+', title: 'CHIẾN DỊCH ĐỘC QUYỀN', description: 'Hơn 20 chiến dịch độc quyền, tỷ lệ chuyển đổi cao từ các thương hiệu hàng đầu.' },
    { value: '30+', title: 'BUỔI HỌC THỰC CHIẾN', description: '30 buổi học chuyên sâu, hỗ trợ giúp bạn nắm bắt, bài tập đánh giá kiến thức sau mỗi buổi.' },
    { value: '500+', title: 'TÀI LIỆU CHUYÊN SÂU', description: 'Video, slide, plan, recap, bài viết, case study thực tiễn, và các công cụ hỗ trợ.' },
    { value: '200+', title: 'GIỜ KINH NGHIỆM', description: 'Số năm kinh nghiệm của các chuyên gia trực tiếp đào tạo cộng lại.' },
    { value: '06', title: 'THÁNG ĐỒNG HÀNH', description: 'Trải nghiệm trọn vẹn ở từng mắt xích điểm chạm trong chương trình.' },
    { value: '100%', title: 'HỖ TRỢ SỰ NGHIỆP', description: 'Group kín nhắc nhở lịch học & tri ân quà tri ân các học viên, hỗ trợ 1-1.' },
    { value: 'TOP 1', title: 'CHỨNG CHỈ GIÁ TRỊ', description: 'Nhận chứng chỉ cuối khóa nếu hoàn thành trên 25 buổi học, có giá trị toàn quốc.' }
];

const StatCard: React.FC<{ value: string; title: string; description: string; }> = ({ value, title, description }) => (
    <div className="bg-[#111827]/60 p-6 rounded-2xl border border-gray-800/70 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-1">
        <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">{value}</p>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-gray-400">{description}</p>
    </div>
);

const Stats: React.FC = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">TẠI SAO CHỌN <span className="text-blue-500">CHÚNG TÔI?</span></h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">Phổ cập kiến thức Marketing chuẩn quốc tế với mức chi phí tối ưu nhất cho học viên.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statsData.map((stat, index) => (
                        <StatCard key={index} value={stat.value} title={stat.title} description={stat.description} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
