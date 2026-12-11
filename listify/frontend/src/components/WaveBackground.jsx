const WAVE_LINES = Array.from({ length: 14 }, (_, i) => i);

const WaveBackground = () => {
    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 h-[62vh] overflow-hidden z-0">
            <svg
                className="w-full h-full"
                viewBox="0 0 1440 520"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
            >
                {WAVE_LINES.map((i) => {
                    const o = i * 11;

                    return (
                        <path
                            key={i}
                            d={`M-80 ${250 + o * 0.6} C 260 ${90 + o}, 540 ${420 - o * 0.4}, 920 ${260 + o * 0.5} C 1180 ${150 + o * 0.6}, 1340 ${240 + o * 0.5}, 1520 ${330 - o * 0.3}`}
                            stroke="#60A5FA"
                            strokeWidth="1.2"
                            strokeOpacity={0.28 - i * 0.012}
                        />
                    );
                })}
            </svg>
        </div>
    );
};

export default WaveBackground;
