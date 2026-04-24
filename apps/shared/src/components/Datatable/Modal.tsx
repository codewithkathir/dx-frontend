import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  createContext,
  useContext,
  useId,
} from 'react';
import { X, AlertTriangle, CheckCircle, Info, HelpCircle, AlertCircle } from 'lucide-react';
import { ModalSize, ModalVariant, ModalContextType } from './types';

const ModalContext = createContext<ModalContextType | null>(null);

const useModalContext = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error('Modal components must be used within Modal');
  return context;
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: ModalSize;
  variant?: ModalVariant;
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  preventScroll?: boolean;
  className?: string;
}

export function Modal({
  isOpen,
  onClose,
  children,
  size = 'md',
  variant = 'default',
  closeOnOverlayClick = true,
  closeOnEsc = true,
  preventScroll = true,
  className = '',
}: ModalProps) {
  const [isClosing, setIsClosing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const id = useId();

  useEffect(() => {
    if (!preventScroll) return;
    if (isOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen, preventScroll]);

  useEffect(() => {
    if (isOpen)
      previousFocusRef.current = document.activeElement as HTMLElement;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!closeOnEsc || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc]);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      setIsClosing(false);
    } else if (isMounted) {
      setIsClosing(true);
      const timer = setTimeout(() => setIsMounted(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isMounted]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 200);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) handleClose();
  };

  const sizeClasses = {
    xs: 'max-w-sm',
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  };

  const variantColors = {
    default: 'border-gray-200',
    danger: 'border-rose-200 bg-rose-50/30',
    warning: 'border-amber-200 bg-amber-50/30',
    success: 'border-emerald-200 bg-emerald-50/30',
    info: 'border-blue-200 bg-blue-50/30',
  };

  if (!isMounted && !isOpen) return null;

  return (
    <ModalContext.Provider
      value={{ isOpen, onClose: handleClose, variant, size, id }}
    >
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
      >
        <div
          className={`fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity duration-200 ${
            isClosing ? 'opacity-0' : 'opacity-100'
          }`}
          onClick={handleOverlayClick}
          aria-hidden="true"
        />
        <div
          ref={modalRef}
          className={`relative w-full ${
            sizeClasses[size]
          } bg-white rounded-2xl shadow-2xl border ${
            variantColors[variant]
          } flex flex-col max-h-[calc(100vh-2rem)] transition-all duration-200 ${
            isClosing
              ? 'opacity-0 scale-95 translate-y-4'
              : 'opacity-100 scale-100 translate-y-0'
          } ${className}`}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>
  );
}

Modal.Header = function ModalHeader({
  children,
  className = '',
  showCloseButton = true,
  icon: CustomIcon,
}: {
  children?: React.ReactNode;
  className?: string;
  showCloseButton?: boolean;
  icon?: React.ElementType;
}) {
  const { onClose, variant, id } = useModalContext();
  const variantIcons = {
    default: null,
    danger: AlertTriangle,
    warning: AlertCircle,
    success: CheckCircle,
    info: Info,
  };
  const variantColors = {
    default: 'text-gray-900',
    danger: 'text-rose-600',
    warning: 'text-amber-600',
    success: 'text-emerald-600',
    info: 'text-blue-600',
  };
  const Icon = CustomIcon || variantIcons[variant];

  return (
    <div
      className={`flex items-start justify-between p-6 border-b border-gray-100 ${className}`}
    >
      <div className="flex items-center gap-3">
        {Icon && (
          <div
            className={`p-2 rounded-lg bg-gray-100 ${variantColors[variant]}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h3
          id={`${id}-title`}
          className={`text-lg font-semibold ${variantColors[variant]}`}
        >
          {children}
        </h3>
      </div>
      {showCloseButton && (
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

Modal.Body = function ModalBody({
  children,
  className = '',
  scrollable = true,
}: {
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
}) {
  return (
    <div
      className={`p-6 text-gray-600 leading-relaxed ${
        scrollable ? 'overflow-y-auto' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

Modal.Footer = function ModalFooter({
  children,
  className = '',
  align = 'right',
}: {
  children?: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right' | 'between';
}) {
  const alignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  };
  return (
    <div
      className={`flex items-center gap-3 p-6 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl ${alignClasses[align]} ${className}`}
    >
      {children}
    </div>
  );
};
