import { Link } from "react-router-dom";

const Logo = ({ to = "/", large = false }) => {
    const iconSize = large ? "w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11" : "w-9 h-9 sm:w-10 sm:h-10";
    const textSize = large ? "text-[20px] sm:text-[24px] lg:text-[28px] leading-none" : "text-[20px] sm:text-[22px]";

    return (
        <Link to={to} className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
            <svg
                className={`${iconSize} shrink-0`}
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M4 13C4 6.8 8.6 2.8 14.8 4.4L29.6 8.3C35.2 9.8 38 14.4 38 20C38 25.6 35.2 30.2 29.6 31.7L14.8 35.6C8.6 37.2 4 33.2 4 27V13Z"
                    fill="#1877F2"
                />
                <rect x="11.5" y="14" width="14" height="12" rx="2.5" fill="white" />
                <rect x="14.5" y="11.8" width="2" height="3.6" rx="1" fill="white" />
                <rect x="20.5" y="11.8" width="2" height="3.6" rx="1" fill="white" />
            </svg>
            <span className={`${textSize} font-bold tracking-tight text-black dark:text-white`}>
                Listify
            </span>
        </Link>
    );
};

export default Logo;
