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
        <div className="flex flex-col gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl px-4 pt-2.5 pb-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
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
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                            selectedTags.includes(tag)
                                ? "bg-[#1A73F0] text-white border-[#1A73F0]"
                                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:border-[#1A73F0]"
                        }`}
                    >
                        {tag}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-[#1A73F0] transition-colors"
                >
                    Add More +
                </button>
            </div>
        </div>
    );
};

export default TagInput;
