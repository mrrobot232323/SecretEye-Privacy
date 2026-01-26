import Link from "next/link";
import Image from "next/image";

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="w-full px-4 md:px-6 h-14 flex items-center justify-between">
                {/* Left Side - Brand */}
                <div className="flex items-center gap-2">
                    <Link
                        href="/"
                        className="font-bold text-[18px] text-slate-900 flex items-center gap-2"
                        style={{ fontFamily: 'var(--font-inter)' }}
                    >
                        <img
                            src="https://www.secreteye.co.in/SecretEyeLogo.svg"
                            alt="Secret Eye Logo"
                            className="w-8 h-8 rounded-full"
                        />
                        SecretEye
                    </Link>
                </div>

                {/* Right Side - Links & Actions */}
                <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
                    <Link href="/about" className="hover:text-slate-900 transition-colors hover:underline underline-offset-4 decoration-2">
                        About
                    </Link>
                    <a
                        href="https://api.whatsapp.com/send/?phone=919509567041&text&type=phone_number&app_absent=0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-slate-900 transition-colors hover:underline underline-offset-4 decoration-2"
                    >
                        Contact
                        <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="opacity-70"
                        >
                            <path d="M7 17l9.2-9.2M17 17V7H7" />
                        </svg>
                    </a>

                    {/* Search Input Mockup */}
                    <div className="hidden md:flex items-center w-64 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-md text-slate-500 cursor-not-allowed hover:border-slate-300 transition-colors group">
                        <span className="flex-1 text-xs">Search documentation...</span>
                        <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400 bg-slate-200 px-1.5 py-0.5 rounded border border-slate-300">
                            <span className="text-xs">⌘</span>K
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
                        {/* GitHub Icon */}
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-slate-900 transition-colors"
                            aria-label="GitHub"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.05-.015-2.055-3.33 .72-4.035-1.605-4.035-1.605-.54-1.38-1.335-1.755-1.335-1.755-1.095-.75.075-.735.075-.735 1.205.09 1.845 1.245 1.845 1.245 1.065 1.815 2.805 1.29 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                        </a>

                        {/* Discord Icon */}
                        <a
                            href="https://discord.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-[#5865F2] transition-colors"
                            aria-label="Discord"
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
