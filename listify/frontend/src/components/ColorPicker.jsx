import { CARD_COLORS } from "../utils/constants";

const ColorPicker = ({ selectedColor, onChange }) => {
    return (
        <div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-3">Card Color</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {CARD_COLORS.map((hex) => {
                    const isSelected = selectedColor?.toLowerCase() === hex.toLowerCase();

                    return (
                        <button
                            key={hex}
                            type="button"
                            onClick={() => onChange(hex)}
                            aria-label={`Select color ${hex}`}
                            style={{ backgroundColor: hex }}
                            className={`w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 transition-transform hover:scale-105 ${
                                isSelected
                                    ? "ring-2 ring-offset-2 ring-gray-800 dark:ring-white dark:ring-offset-gray-950 scale-105"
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
