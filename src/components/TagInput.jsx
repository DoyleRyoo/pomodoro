import React, { useState } from 'react';
import { useTimer } from '../hooks/useTimer';

const TagInput = () => {
  const {
    mode,
    currentTag,
    setCurrentTag,
    tagHistory,
    setTagHistory,
    isRunning,
  } = useTimer();

  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState('');

  // Lock tagging if timer is running and it's a Focus Session
  const isDisabled = isRunning;
  
  // Hide or fade tagging area during breaks since we focus on resting
  const isBreak = mode === 'SHORT_BREAK' || mode === 'LONG_BREAK';

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTag = inputValue.trim();
    if (cleanTag) {
      setCurrentTag(cleanTag);
      // Update history
      if (!tagHistory.includes(cleanTag)) {
        const newHistory = [cleanTag, ...tagHistory.filter(t => t !== cleanTag)].slice(0, 5);
        setTagHistory(newHistory);
      }
      setIsEditing(false);
    }
  };

  const handleChipClick = (tag) => {
    if (isDisabled) return;
    setCurrentTag(tag);
  };

  return (
    <div className={`w-full bg-white/10 backdrop-blur-md border border-white/10 rounded-card p-5 shadow-m3-elevation-1 flex flex-col space-y-4 transition-all duration-500 ${isBreak ? 'opacity-40 pointer-events-none' : ''}`}>
      <div className="flex items-center space-x-1.5 px-1 text-white/85">
        <span className="material-symbols-rounded text-sm">sell</span>
        <span className="text-caption-text uppercase tracking-wider">현재 집중할 작업</span>
      </div>

      {isEditing && !isDisabled ? (
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="예: 알고리즘 문제 풀이, 독서..."
            className="flex-grow h-11 px-4 rounded-[14px] border border-[#CBD5E1] bg-slate-900/60 text-white text-body-text focus:outline-none focus:border-focusPrimary focus:ring-1 focus:ring-focusPrimary transition-all duration-300"
            autoFocus
            onBlur={() => {
              // Delay slightly so form submit can trigger if clicked
              setTimeout(() => setIsEditing(false), 200);
            }}
          />
          <button
            type="submit"
            className="h-11 px-4 bg-focusPrimary hover:bg-red-600 text-white font-bold text-caption-text rounded-[14px] transition-all duration-300 shadow-md"
          >
            적용
          </button>
        </form>
      ) : (
        <div 
          onClick={() => {
            if (isDisabled) return;
            setInputValue(currentTag);
            setIsEditing(true);
          }}
          className={`h-11 w-full flex items-center justify-between px-4 rounded-[14px] border border-white/20 bg-black/10 text-body-text transition-all duration-300 ${
            isDisabled 
              ? 'opacity-75 cursor-not-allowed' 
              : 'hover:bg-black/20 cursor-pointer border-dashed hover:border-solid hover:border-white/40'
          }`}
        >
          <span className={`font-medium ${currentTag ? 'text-white' : 'text-white/40'}`}>
            {currentTag || '집중할 작업을 입력해 주세요...'}
          </span>
          {!isDisabled && (
            <span className="material-symbols-rounded text-white/50 text-sm">edit</span>
          )}
        </div>
      )}

      {/* Tag History Chips */}
      <div className="flex flex-col space-y-2">
        <span className="text-caption-text text-white/50 uppercase tracking-wider px-1">최근 태그</span>
        <div className="flex flex-wrap gap-1.5">
          {tagHistory.map((tag) => {
            const isSelected = currentTag === tag;
            return (
              <button
                key={tag}
                disabled={isDisabled}
                onClick={() => handleChipClick(tag)}
                className={`text-caption-text px-3 py-1.5 rounded-chip font-medium transition-all duration-300 ${
                  isSelected
                    ? 'bg-focusPrimary text-white shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {tag}
              </button>
            );
          })}
          {tagHistory.length === 0 && (
            <span className="text-caption-text text-white/30 italic px-1">기록이 없습니다.</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TagInput;
