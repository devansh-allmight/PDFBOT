import React from 'react';
import { FileText, Upload, MessageCircle, ArrowRight, Zap, Shield, Clock } from 'lucide-react';

interface LandingPageProps {
    onNavigateToChat: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToChat }) => {
    const features = [
        {
            icon: FileText,
            title: 'PDF Processing',
            description: 'Advanced text extraction from any PDF document'
        },
        {
            icon: MessageCircle,
            title: 'AI Chat',
            description: 'Natural conversation about your document content'
        },
        {
            icon: Zap,
            title: 'Instant Analysis',
            description: 'Get insights and answers in seconds'
        },
        {
            icon: Shield,
            title: 'Secure',
            description: 'Your documents stay private and secure'
        },
        {
            icon: Clock,
            title: 'Fast',
            description: 'Lightning-fast processing and responses'
        },
        {
            icon: Upload,
            title: 'Easy Upload',
            description: 'Simple drag-and-drop interface'
        }
    ];

    return (
        <div className="min-h-screen overflow-hidden bg-vintage-white">
            {/* Enhanced Aesthetic Background Elements */}
            <div className="fixed inset-0 pointer-events-none">
                {/* Diagonal Lines - More and varied */}
                <div className="absolute w-20 h-px rotate-45 opacity-50 top-16 left-8 bg-vintage-gray-300 animate-fade-in"></div>
                <div className="absolute h-px -rotate-45 top-24 right-16 w-28 bg-vintage-gray-300 opacity-40 animate-fade-in animation-delay-200"></div>
                <div className="absolute w-16 h-px top-40 left-1/4 bg-vintage-gray-300 rotate-12 opacity-35 animate-fade-in animation-delay-300"></div>
                <div className="absolute w-24 h-px bottom-32 left-16 bg-vintage-gray-300 rotate-12 opacity-45 animate-fade-in animation-delay-500"></div>
                <div className="absolute w-32 h-px bottom-48 right-12 bg-vintage-gray-300 -rotate-12 opacity-40 animate-fade-in animation-delay-700"></div>
                <div className="absolute h-px top-1/2 right-1/4 w-18 bg-vintage-gray-300 rotate-75 opacity-30 animate-fade-in animation-delay-1000"></div>
                <div className="absolute h-px top-3/4 left-1/3 w-22 bg-vintage-gray-300 -rotate-30 opacity-35 animate-fade-in animation-delay-500"></div>

                {/* Horizontal Flowing Lines */}
                <div className="absolute left-0 w-full h-px top-1/3 bg-gradient-to-r from-transparent via-vintage-gray-300 to-transparent opacity-20 animate-fade-in animation-delay-300"></div>
                <div className="absolute left-0 w-full h-px bottom-1/3 bg-gradient-to-r from-transparent via-vintage-gray-300 to-transparent opacity-15 animate-fade-in animation-delay-700"></div>

                {/* Dotted Lines - Enhanced patterns */}
                <div className="absolute flex space-x-1 top-1/4 left-1/4 animate-fade-in animation-delay-500">
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full opacity-25 bg-vintage-gray-400"
                            style={{ animationDelay: `${i * 0.08}s` }}></div>
                    ))}
                </div>
                <div className="absolute flex space-x-1 top-2/3 right-1/4 animate-fade-in animation-delay-700">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full bg-vintage-gray-400 opacity-20"
                            style={{ animationDelay: `${i * 0.12}s` }}></div>
                    ))}
                </div>
                <div className="absolute flex space-x-1 rotate-90 top-1/2 left-8 animate-fade-in animation-delay-300">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full bg-vintage-gray-400 opacity-30"></div>
                    ))}
                </div>

                {/* Vertical Dotted Lines */}
                <div className="absolute flex flex-col space-y-1 top-1/3 left-1/2 animate-fade-in animation-delay-500">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full bg-vintage-gray-400 opacity-15"></div>
                    ))}
                </div>
                <div className="absolute flex flex-col space-y-1 top-1/4 right-1/3 animate-fade-in animation-delay-700">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full opacity-25 bg-vintage-gray-400"></div>
                    ))}
                </div>

                {/* Corner and Scattered Decorative Elements */}
                <div className="absolute w-8 h-8 border rounded-full opacity-25 top-20 right-20 border-vintage-gray-300 animate-vintage-pulse"></div>
                <div className="absolute w-6 h-6 rotate-45 border bottom-24 left-20 border-vintage-gray-300 opacity-20 animate-vintage-pulse animation-delay-300"></div>
                <div className="absolute w-4 h-4 rotate-45 top-1/2 left-16 bg-vintage-gray-300 opacity-15 animate-vintage-pulse animation-delay-500"></div>
                <div className="absolute w-10 h-10 border-2 bottom-1/3 right-24 border-vintage-gray-300 opacity-20 animate-vintage-pulse animation-delay-700"></div>

                {/* Flowing Curves (using CSS transforms) */}
                <div className="absolute top-0 w-1 h-32 transform left-1/4 bg-gradient-to-b from-transparent via-vintage-gray-300 to-transparent opacity-20 rotate-12 animate-fade-in animation-delay-1000"></div>
                <div className="absolute bottom-0 w-1 h-24 transform right-1/3 bg-gradient-to-t from-transparent via-vintage-gray-300 to-transparent opacity-15 -rotate-12 animate-fade-in animation-delay-1000"></div>
            </div>

            {/* Navigation - Fully Responsive */}
            <nav className="relative z-10 px-4 py-3 border-b sm:px-6 lg:px-8 border-vintage-gray-200 bg-vintage-white/95 backdrop-blur-sm">
                <div className="flex items-center justify-between max-w-6xl mx-auto">
                    <div className="flex items-center space-x-2">
                        <div className="flex items-center justify-center w-6 h-6 rounded-md sm:w-7 sm:h-7 bg-vintage-black">
                            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-vintage-white" />
                        </div>
                        <span className="text-lg font-semibold sm:text-xl font-display tracking-vintage">DocuBot</span>
                    </div>
                    <div className="items-center hidden space-x-4 sm:flex">
                        <button className="text-sm nav-link">Features</button>
                        <button className="text-sm nav-link">About</button>
                        <button
                            onClick={onNavigateToChat}
                            className="btn-primary text-sm px-4 py-1.5"
                        >
                            Get Started
                        </button>
                    </div>
                    <div className="sm:hidden">
                        <button
                            onClick={onNavigateToChat}
                            className="btn-primary text-sm px-3 py-1.5"
                        >
                            Start
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section - Enhanced with more elements and fully responsive */}
            <section className="relative z-10 px-4 pt-8 pb-12 sm:pt-12 lg:pt-16 sm:pb-16 lg:pb-20 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="space-y-4 sm:space-y-6">
                        <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl font-display tracking-vintage text-vintage-black animate-slide-up">
                           Chat with your<br /><span>documents </span>
                            <span className="text-2xl font-medium sm:text-3xl md:text-4xl lg:text-5xl text-vintage-gray-700">in seconds</span>
                        </h1>

                        {/* Enhanced decorative elements around hero */}
                        <div className="relative py-4 sm:py-6">
                            <div className="w-16 mx-auto decorative-line sm:w-20 md:w-24 animate-fade-in animation-delay-300"></div>
                            <div className="absolute transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
                                <div className="flex space-x-1">
                                    <div className="w-1 h-1 rounded-full bg-vintage-gray-400 opacity-40"></div>
                                    <div className="w-1 h-1 rounded-full bg-vintage-gray-400 opacity-60"></div>
                                    <div className="w-1 h-1 rounded-full bg-vintage-gray-400 opacity-40"></div>
                                </div>
                            </div>
                        </div>

                        <p className="max-w-2xl px-4 mx-auto text-base leading-relaxed sm:text-lg md:text-xl text-vintage-gray-600 animate-slide-up animation-delay-200 sm:px-0">
                            Upload any PDF and start chatting. Get instant answers, summaries, and insights
                            without reading through hundreds of pages.
                        </p>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-3 px-4 mt-6 sm:mt-8 sm:flex-row sm:px-0 animate-slide-up animation-delay-500">
                        <button
                            onClick={onNavigateToChat}
                            className="flex items-center justify-center w-full px-6 py-3 space-x-2 text-base sm:w-auto btn-primary group"
                        >
                            <span>Start Now</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            onClick={onNavigateToChat}
                            className="w-full px-6 py-3 text-base sm:w-auto btn-outline"
                        >
                            See It Work
                        </button>
                    </div>
                </div>
            </section>

            {/* Decorative Divider - Responsive */}
            <div className="relative z-10 px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-center space-x-4">
                        <div className="flex-1 decorative-line"></div>
                        <div className="decorative-dots"></div>
                        <div className="flex-1 decorative-line"></div>
                    </div>
                </div>
            </div>

            {/* Features Section - Fully Responsive Grid */}
            <section className="relative z-10 px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8 text-center sm:mb-12">
                        <h2 className="mb-3 text-xl font-semibold sm:text-2xl md:text-3xl font-display tracking-vintage">
                            Everything You Need
                        </h2>
                        <p className="max-w-2xl px-4 mx-auto text-sm text-vintage-gray-600 sm:text-base sm:px-0">
                            Powerful AI meets elegant design. Process documents faster than ever before.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="card-feature group animate-slide-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex items-start space-x-3">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center w-8 h-8 transition-colors duration-300 rounded-lg bg-vintage-gray-100 group-hover:bg-vintage-black">
                                            <feature.icon className="w-4 h-4 transition-colors duration-300 text-vintage-gray-600 group-hover:text-vintage-white" />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="mb-1 text-base font-semibold text-vintage-black">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm leading-5 text-vintage-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - Responsive */}
            <section className="relative z-10 px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8 bg-vintage-gray-50">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold sm:text-2xl md:text-3xl font-display tracking-vintage">
                            Stop Reading. Start Asking.
                        </h2>
                        <p className="max-w-xl px-4 mx-auto text-sm text-vintage-gray-600 sm:text-base sm:px-0">
                            Transform how you work with documents. Upload, ask, get answers.
                        </p>
                    </div>

                    <div className="mt-6">
                        <button
                            onClick={onNavigateToChat}
                            className="inline-flex items-center justify-center w-full px-8 py-3 space-x-2 text-base sm:w-auto btn-primary group"
                        >
                            <span>Start Now</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer - Responsive */}
            <footer className="relative z-10 border-t border-vintage-gray-200 bg-vintage-white">
                <div className="max-w-6xl px-4 py-6 mx-auto sm:px-6 lg:px-8 sm:py-8">
                    <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0">
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center justify-center w-5 h-5 rounded bg-vintage-black">
                                <FileText className="w-3 h-3 text-vintage-white" />
                            </div>
                            <span className="font-medium font-display text-vintage-black">DocuBot</span>
                        </div>

                        <div className="flex flex-col items-center space-y-2 text-xs text-center sm:flex-row sm:space-y-0 sm:space-x-6 sm:text-sm text-vintage-gray-600">
                            <span>AI-Powered PDF Analysis</span>
                            <span className="hidden sm:inline">•</span>
                            <span>© 2025</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
