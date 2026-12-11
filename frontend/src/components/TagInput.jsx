import { useState } from "react";

import { DEFAULT_TAGS } from "../utils/constants";

const TagInput = ({ selectedTags = [], availableTags = [], onChange }) => {
    const [inputValue, setInputValue] = useState("");
    const allChips = [...DEFAULT_TAGS];

    for (const tag of [...availableTags, ...selectedTags]) {
        if (!allChips.includes(tag)) {
            allChips.push(tag);
        }
    }

    // toggle selected tag
    const toggleTag = (tag) => {
        const next = selectedTags.includes(tag)
            ? selectedTags.filter((t) => t !== tag)
            : [...selectedTags, tag];

        onChange(next);
    };

    // add custom tag from input
    const handleAddTag = () => {
        const trimmed = inputValue.trim();

        if (!trimmed) {
            return;
        }

        if (!selectedTags.includes(trimmed)) {
            onChange([...selectedTags, trimmed]);
        }

        setInputValue("");
    };

    return (
        <div className="flex flex-col gap-5 sm:pt-3">
            <div className="bg-white dark:bg-gray-800 rounded-[12px] px-4 pt-3 pb-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100/70 dark:border-gray-700">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddTag();
                        }
                    }}
                    placeholder="Set a tag for your task"
                    className="w-full bg-transparent text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 border-b border-gray-300 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1A73F0]"
                />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
                {allChips.map((tag) => (
                    <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`px-4 py-1.5 rounded-[8px] text-xs font-medium border transition-colors ${selectedTags.includes(tag)
                                ? "bg-[#1A73F0] text-white border-[#1A73F0]"
                                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-200/80 dark:border-gray-700 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-[#1A73F0]"
                            }`}
                    >
                        {tag}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-4 py-1.5 rounded-[8px] text-xs font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200/80 dark:border-gray-700 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-[#1A73F0] transition-colors"
                >
                    Add More +
                </button>
            </div>
        </div>
    );
};

export default TagInput;
