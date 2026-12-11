import { Link } from "react-router-dom";

const Logo = ({ to = "/" }) => {
    return (
        <Link to={to} className="inline-flex items-center gap-2.5 select-none">
            <svg className="w-9 h-9 shrink-0" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <path
                    d="M4 12C4 7.58172 7.58172 4 12 4H24C30.6274 4 36 9.37258 36 16V24C36 30.6274 30.6274 36 24 36H12C7.58172 36 4 32.4183 4 28V12Z"
                    fill="#1A73F0"
                />
                <rect x="12" y="14" width="16" height="13" rx="2.5" fill="white" />
                <rect x="15" y="11.5" width="2.2" height="4" rx="1" fill="white" />
                <rect x="22.8" y="11.5" width="2.2" height="4" rx="1" fill="white" />
            </svg>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Listify
            </span>
        </Link>
    );
};

export default Logo;
