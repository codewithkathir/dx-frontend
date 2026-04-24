import { ElementType, ReactNode } from "react";
import { Modal } from "@shared/src/components/Datatable/Modal";
import { ModalSize } from "@shared/src/components/Datatable/types";
import { Button } from "@shared/src/components/Datatable/Utils";

interface FormModalProps {
  isOpen: boolean;
  title: string;
  description?: string;
  icon?: ElementType;
  size?: ModalSize;
  onClose: () => void;
  onSubmit: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  children: ReactNode;
  footerContent?: ReactNode;
}

export default function FormModal({
  isOpen,
  onClose,
  onSubmit,
  title,
  description,
  icon,
  size = "lg",
  submitLabel = "Save",
  cancelLabel = "Cancel",
  loading = false,
  children,
  footerContent,
}: FormModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size={size} variant="info">
      <Modal.Header icon={icon}>{title}</Modal.Header>
      {description && (
        <div className="px-6 pt-1 text-sm text-slate-500">{description}</div>
      )}
      <Modal.Body className="bg-slate-50">{children}</Modal.Body>
      <Modal.Footer className="bg-white">
        {footerContent || (
          <div className="flex items-center justify-end gap-2 w-full">
            <Button
              variant="secondary"
              onClick={onClose}
              disabled={loading}
            >
              {cancelLabel}
            </Button>
            <Button
              variant="primary"
              onClick={onSubmit}
              disabled={loading}
              className="!bg-indigo-600 hover:!bg-indigo-700"
            >
              {loading ? "Saving..." : submitLabel}
            </Button>
          </div>
        )}
      </Modal.Footer>
    </Modal>
  );
}
