import React from 'react'

interface TextDisplayProps {
    text: string
    isLoading: boolean
}

const TextDisplay: React.FC<TextDisplayProps> = ({ text, isLoading }) => {
    if (isLoading) {
        return (
            <div className="h-96 border rounded-xl bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">PDF থেকে টেক্সট নিষ্কাশন করা হচ্ছে...</p>
                </div>
            </div>
        )
    }

    if (!text) {
        return (
            <div className="h-96 border rounded-xl bg-gray-50 flex flex-col items-center justify-center p-8">
                <svg className="w-20 h-20 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500 text-center">
                    নিষ্কাশিত টেক্সট এখানে প্রদর্শিত হবে।<br />
                    প্রথমে একটি PDF ফাইল আপলোড করুন।
                </p>
            </div>
        )
    }

    return (
        <div className="relative">
            <div className="h-96 border rounded-xl bg-gray-900 text-gray-100 p-4 overflow-auto font-mono text-sm">
                <pre className="whitespace-pre-wrap">
                    {text}
                </pre>
            </div>
            <div className="absolute top-2 right-2">
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    {text.length > 10000 ? 'বড় টেক্সট' : 'সাধারণ টেক্সট'}
                </span>
            </div>
        </div>
    )
}

export default TextDisplay