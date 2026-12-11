import { CARD_COLORS } from "../utils/constants";

const ColorPicker = ({ selectedColor, onChange }) => {
    return (
        <div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Card Color</p>
            <div className="flex flex-wrap lg:flex-nowrap items-center lg:justify-between gap-3">
                {CARD_COLORS.map((hex) => {
                    const isSelected = selectedColor?.toLowerCase() === hex.toLowerCase();

                    return (
                        <button
                            key={hex}
                            type="button"
                            onClick={() => onChange(hex)}
                            aria-label={`Select color ${hex}`}
                            style={{ backgroundColor: hex }}
                            className={`w-10 h-10 xl:w-11 xl:h-11 rounded-full ring-2 ring-gray-100 dark:ring-gray-800 shadow-[0_2px_6px_rgba(0,0,0,0.06)] transition-transform hover:scale-105 ${
                                isSelected
                                    ? "ring-2 ring-offset-2 ring-gray-600 dark:ring-white dark:ring-offset-gray-950 scale-105"
                                    : ""
                            }`}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default ColorPicker;
