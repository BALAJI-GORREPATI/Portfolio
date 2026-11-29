import React, { useState, useRef, useEffect } from 'react';
import { Mail, ExternalLink, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface EmailActionMenuProps {
  buttonClassName: string;
  iconClassName?: string;
  placement?: 'top' | 'bottom';
  ariaLabel?: string;
}

export const EmailActionMenu: React.FC<EmailActionMenuProps> = ({
  buttonClassName,
  iconClassName = 'w-5 h-5',
  placement = 'bottom',
  ariaLabel = 'Email options',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const email = personalInfo.email;
  const mailtoUrl = `mailto:${email}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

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

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setIsOpen(false);
      }, 1200);
    } catch {
      setCopied(false);
    }
  };

  const positionClasses =
    placement === 'top'
      ? 'bottom-full mb-2.5 left-1/2 -translate-x-1/2'
      : 'top-full mt-2.5 left-1/2 -translate-x-1/2';

  return (
    <div className="relative inline-flex" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${buttonClassName} cursor-pointer`}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <Mail className={iconClassName} />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Email contact options"
          className={`absolute ${positionClasses} w-56 rounded-2xl bg-white border border-[#e3dccd] shadow-2xl shadow-[#493b25]/15 p-1.5 z-50 text-left`}
        >
          <a
            href={mailtoUrl}
            role="menuitem"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[#243b35] border border-transparent hover:text-[#123f4b] hover:bg-[#e7f4f4] hover:border-[#1f7a8c]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a8c] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#1f7a8c] shrink-0" />
            <span>Open Default Email App</span>
          </a>

          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[#243b35] border border-transparent hover:text-[#123f4b] hover:bg-[#eef7e8] hover:border-[#77b255]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a8c] transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#77b255] shrink-0" />
            <span>Open Gmail</span>
          </a>

          <div className="h-[1px] bg-[#e3dccd] my-1" />

          <button
            type="button"
            role="menuitem"
            onClick={handleCopyEmail}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[#243b35] border border-transparent hover:text-[#123f4b] hover:bg-[#fff8ec] hover:border-[#e3dccd] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a8c] transition-colors cursor-pointer text-left"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#77b255] shrink-0" />
                <span className="text-[#123f4b] font-semibold">Copied Email!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#65776d] shrink-0" />
                <span>Copy Email Address</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
