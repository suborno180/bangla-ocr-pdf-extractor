import React from 'react'

const Header: React.FC = () => {
    return (
        <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold">PDF Text Extractor</h1>
                        <p className="mt-2 text-blue-100">
                            বাংলা ও ইংরেজি PDF থেকে টেক্সট নিষ্কাশন করুন
                        </p>
                    </div>
                    <div className="mt-4 md:mt-0 text-sm">
                        <p>সম্পূর্ণ নিরাপদ • কোনো ডেটা সার্ভারে সংরক্ষিত হয় না</p>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header