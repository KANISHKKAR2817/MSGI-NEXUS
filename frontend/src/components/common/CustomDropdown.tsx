import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  badge?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  label?: string;
  prefixIcon?: React.ComponentType<{ className?: string }>;
  placeholder?: string;
  className?: string;
  containerClassName?: string;
  menuWidth?: string;
  align?: 'left' | 'right';
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  value,
  onChange,
  options,
  label,
  prefixIcon: PrefixIcon,
  placeholder = 'Select...',
  className = '',
  containerClassName = '',
  menuWidth = 'w-56',
  align = 'left'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];
  const isFullWidth = className.includes('w-full') || containerClassName.includes('w-full');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`relative select-none text-left ${
        isFullWidth ? 'w-full block' : 'inline-block'
      } ${isOpen ? 'z-[100]' : 'z-20'} ${containerClassName}`}
    >
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#140E08] hover:bg-[#1E150C] border transition-all text-xs font-semibold cursor-pointer shadow-sm ${
          isFullWidth ? 'w-full justify-between' : ''
        } ${
          isOpen
            ? 'border-[#F5C542] ring-2 ring-[#F5C542]/40 text-[#F5C542] bg-[#1E150C]'
            : 'border-[#594522]/90 hover:border-[#F5C542]/70 text-[#F4E9CF]'
        } ${className}`}
      >
        <div className="flex items-center space-x-2 truncate mr-1.5 flex-1 text-left">
          {PrefixIcon && <PrefixIcon className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />}
          {label && <span className="text-[10px] font-mono text-[#A89D88] shrink-0">{label}:</span>}
          <span className="truncate text-xs font-semibold text-[#F4E9CF]">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        <ChevronDown
          className={`w-3.5 h-3.5 text-[#A89D88] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#F5C542]' : ''
          }`}
        />
      </button>

      {/* Floating Menu with 100% Solid Background & High-Contrast Items */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
            className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-1.5 ${
              isFullWidth ? 'w-full min-w-full' : menuWidth
            } min-w-[240px] max-h-72 overflow-y-auto rounded-2xl bg-[#140E08] border-2 border-[#F5C542]/70 shadow-[0_25px_60px_rgba(0,0,0,0.99),0_0_20px_rgba(245,197,66,0.18)] p-1.5 z-[100] space-y-1 custom-scrollbar ring-1 ring-[#F5C542]/20`}
            style={{ backgroundColor: '#140E08' }}
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              const OptionIcon = option.icon;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#F5C542]/25 via-[#F5C542]/15 to-[#F5C542]/10 text-[#F5C542] font-bold border border-[#F5C542]/60 shadow-sm'
                      : 'text-[#F4E9CF] hover:bg-[#22180D] hover:text-[#FFFFFF] border border-transparent hover:border-[#594522]/60'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate mr-2 flex-1">
                    {OptionIcon && (
                      <OptionIcon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[#F5C542]' : 'text-[#A89D88]'
                        }`}
                      />
                    )}
                    <span className="truncate font-medium">{option.label}</span>
                  </div>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    {option.badge && (
                      <span className="px-1.5 py-0.5 rounded-md bg-[#251D12] border border-[#594522]/60 text-[9px] font-mono text-[#F5C542] font-bold">
                        {option.badge}
                      </span>
                    )}
                    {isSelected && (
                      <div className="w-4 h-4 rounded-full bg-[#F5C542]/25 border border-[#F5C542]/60 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#F5C542]" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
