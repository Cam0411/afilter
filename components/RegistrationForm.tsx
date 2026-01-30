
import React, { useState } from 'react';

// !!! IMPORTANT !!!
// Replace this URL with your actual Google Apps Script Web App URL after deploying it.
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw1Mk8RZOQ5CxZOYtaISaCDaIPrDd5osyYEvi_vThFV4MO4N4_VlBkt22v5QxJJx0-B/exec';

const InputField: React.FC<{ id: string; label: string; type: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; disabled: boolean; }> = ({ id, label, type, value, onChange, placeholder, disabled }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input
            type={type}
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/25 focus:border-blue-500 transition-all duration-300 disabled:opacity-50"
            required
            disabled={disabled}
        />
    </div>
);

const RegistrationForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        account: '',
        email: '',
        phone: '',
    });
    const [submissionState, setSubmissionState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmissionState('submitting');

        const scriptForm = new FormData();
        scriptForm.append('name', formData.name);
        scriptForm.append('account', formData.account);
        scriptForm.append('email', formData.email);
        scriptForm.append('phone', formData.phone);

        fetch(SCRIPT_URL, {
            method: 'POST',
            body: scriptForm,
        })
        .then(response => {
            // Even with errors, fetch for 'no-cors' mode might not throw.
            // We optimistically assume success. Proper handling needs a different deployment mode.
            console.log('Success:', response);
            setSubmissionState('success');
        })
        .catch(error => {
            console.error('Error!', error.message);
            setSubmissionState('error');
        });
    };

    return (
        <div className="w-full max-w-2xl bg-[#111827]/80 p-8 md:p-12 rounded-2xl border border-gray-800/70 backdrop-blur-sm shadow-2xl shadow-blue-900/20 relative">
            {submissionState === 'success' ? (
                <div className="text-center py-10">
                    <h2 className="text-3xl font-bold text-green-400 mb-4">Đăng Ký Thành Công!</h2>
                    <p className="text-gray-300">Cảm ơn bạn đã đăng ký. Vui lòng kiểm tra email để nhận link affiliate và thông tin khoá học.</p>
                </div>
            ) : (
                <>
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Trở Thành Chiến Binh</h2>
                        <p className="text-gray-400">Điền thông tin bên dưới để bắt đầu.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <InputField id="name" label="Họ và Tên" type="text" value={formData.name} onChange={handleChange} placeholder="Nguyễn Văn A" disabled={submissionState === 'submitting'} />
                        <InputField id="account" label="Tài khoản (Username)" type="text" value={formData.account} onChange={handleChange} placeholder="nguyenvana" disabled={submissionState === 'submitting'} />
                        <InputField id="email" label="Email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" disabled={submissionState === 'submitting'} />
                        <InputField id="phone" label="Số điện thoại" type="tel" value={formData.phone} onChange={handleChange} placeholder="09xxxxxxxx" disabled={submissionState === 'submitting'} />
                        
                        {submissionState === 'error' && (
                            <p className="text-red-400 text-sm text-center">Đã có lỗi xảy ra. Vui lòng thử lại.</p>
                        )}
                        
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white font-bold py-4 px-10 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50 shadow-lg shadow-blue-600/40 disabled:bg-gray-500 disabled:cursor-not-allowed"
                            disabled={submissionState === 'submitting'}
                        >
                            {submissionState === 'submitting' ? 'Đang gửi...' : 'Đăng Ký Ngay'}
                        </button>
                    </form>
                </>
            )}
        </div>
    );
};

export default RegistrationForm;
