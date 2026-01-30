
import React, { useState, useEffect } from 'react';

const caseStudyImages = [
    'https://ik.imagekit.io/39wvgoqre/D%E1%BB%AF%20li%E1%BB%87u%20/%E1%BA%A2nh%20ch%E1%BB%A5p%20m%C3%A0n%20h%C3%ACnh%202026-01-30%20195702.png',
    'https://ik.imagekit.io/39wvgoqre/D%E1%BB%AF%20li%E1%BB%87u%20/%E1%BA%A2nh%20ch%E1%BB%A5p%20m%C3%A0n%20h%C3%ACnh%202026-01-30%20195629.png',
    'https://ik.imagekit.io/39wvgoqre/D%E1%BB%AF%20li%E1%BB%87u%20/%E1%BA%A2nh%20ch%E1%BB%A5p%20m%C3%A0n%20h%C3%ACnh%202026-01-30%20195646.png'
];

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
    </svg>
);

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
    </svg>
);


const CaseStudies: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? caseStudyImages.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === caseStudyImages.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000); // Auto-slide every 5 seconds
        return () => clearInterval(slideInterval);
    }, [currentIndex]);

    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">THÀNH QUẢ <span className="text-blue-500">THỰC TẾ</span></h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">Đây là những gì học viên của chúng tôi đã đạt được. Bạn cũng có thể!</p>
                </div>
                <div className="max-w-4xl mx-auto relative group">
                    <div className="relative h-[450px] overflow-hidden rounded-2xl border border-gray-800/70 bg-[#111827]/60 shadow-lg shadow-blue-900/10">
                        <div
                            className="flex transition-transform ease-in-out duration-700 h-full"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {caseStudyImages.map((src, index) => (
                                <img
                                    key={index}
                                    src={src}
                                    alt={`Case Study ${index + 1}`}
                                    className="min-w-full h-full object-contain p-4"
                                />
                            ))}
                        </div>
                    </div>
                    {/* Left Arrow */}
                    <button onClick={prevSlide} className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-12 transform bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100">
                        <ArrowLeftIcon />
                    </button>
                    {/* Right Arrow */}
                    <button onClick={nextSlide} className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-12 transform bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100">
                        <ArrowRightIcon />
                    </button>
                    <div className="flex items-center justify-center gap-2 absolute bottom-5 right-0 left-0">
                        {caseStudyImages.map((_, i) => (
                             <div key={i} className={`transition-all w-3 h-3 bg-white rounded-full ${currentIndex === i ? "p-2" : "bg-opacity-50"}`} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
