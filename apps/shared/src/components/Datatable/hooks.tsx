import { useState, useCallback } from 'react';
import { Modal } from './Modal';
import { ModalVariant } from './types';
import { Button } from './Utils';
import { Loader2, AlertTriangle, AlertCircle, HelpCircle } from 'lucide-react';

export function useModal(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState);
  return {
    isOpen,
    open: useCallback(() => setIsOpen(true), []),
    close: useCallback(() => setIsOpen(false), []),
    toggle: useCallback(() => setIsOpen((p) => !p), []),
    setIsOpen,
  };
}

export function useConfirm() {
  const [config, setConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: (() => void) | null;
    variant: ModalVariant;
    loading: boolean;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null,
    variant: 'default',
    loading: false,
  });

  const confirm = useCallback(
    (options: {
      title: string;
      message: string;
      onConfirm: () => void | Promise<void>;
      variant?: ModalVariant;
    }) => {
      setConfig({
        isOpen: true,
        title: options.title,
        message: options.message,
        onConfirm: async () => {
          setConfig((p) => ({ ...p, loading: true }));
          try {
            await options.onConfirm();
          } finally {
            setConfig((p) => ({ ...p, isOpen: false, loading: false }));
          }
        },
        variant: options.variant || 'default',
        loading: false,
      });
    },
    []
  );

  const close = useCallback(
    () => setConfig((p) => ({ ...p, isOpen: false, loading: false })),
    []
  );

  const modal = (
    <Modal
      isOpen={config.isOpen}
      onClose={close}
      size="sm"
      variant={config.variant}
    >
      <Modal.Header
        icon={
          config.variant === 'danger'
            ? AlertTriangle
            : config.variant === 'warning'
            ? AlertCircle
            : HelpCircle
        }
      >
        {config.title}
      </Modal.Header>
      <Modal.Body>
        <p>{config.message}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button
          onClick={close}
          disabled={config.loading}
          variant="secondary"
        >
          Cancel
        </Button>
        <Button
          onClick={() => config.onConfirm?.()}
          disabled={config.loading}
          variant={config.variant === 'danger' ? 'danger' : config.variant === 'warning' ? 'secondary' : 'primary'}
          icon={config.loading ? Loader2 : undefined}
        >
          {config.loading ? 'Processing...' : 'Confirm'}
        </Button>
      </Modal.Footer>
    </Modal>
  );

  return { confirm, modal, close };
}
