import { memo, useCallback, useEffect, useState } from "react";
import { HiUpload, HiX, HiDocument, HiDocumentText } from "react-icons/hi";
import { STATUS_STYLES } from "./statusStyles";

type FileValue<T extends boolean> = T extends true ? File[] | null : File | null;

interface MaterialFileProps<T extends boolean = false> {
  id: string;
  value?: FileValue<T>;
  onChange: (files: FileValue<T>) => void;
  accept?: string;
  multiple?: T;
  maxSizeMB?: number;
  required?: boolean;
  status?: "default" | "success" | "error";
  helperText?: string;
  errorText?: string;
}

function MaterialFile<T extends boolean = false>({
  id,
  value,
  onChange,
  accept,
  multiple,
  maxSizeMB = 5,
  required,
  status = "default",
  helperText,
  errorText,
}: MaterialFileProps<T>) {
  const styles = STATUS_STYLES[status];
  const [isDragging, setIsDragging] = useState(false);
  const [internalError, setInternalError] = useState<string | null>(null);
  const [previews, setPreviews] = useState<{ url: string; type: string }[]>([]);

  const validateFiles = (files: FileList | null): FileValue<T> => {
    if (!files || files.length === 0) {
      if (required) setInternalError("File is required");
      return null as FileValue<T>;
    }

    const list = Array.from(files);
    for (const file of list) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        setInternalError(`Max size ${maxSizeMB}MB`);
        return null as FileValue<T>;
      }
    }

    setInternalError(null);
    return (multiple ? list : list[0]) as FileValue<T>;
  };

  const handleFiles = (files: FileList | null) => {
    const valid = validateFiles(files);
    onChange(valid);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, []);

  useEffect(() => {
    let urls: { url: string; type: string }[] = [];
    if (value) {
      const files = Array.isArray(value) ? value : [value];
      urls = files.map((f) =>
        f.type.startsWith("image/")
          ? { url: URL.createObjectURL(f), type: "image" }
          : { url: "", type: f.type }
      );
    }
    setPreviews(urls);
    return () => urls.forEach((p) => p.url && URL.revokeObjectURL(p.url));
  }, [value]);

  const removeFile = (index: number) => {
    if (!multiple) {
      onChange(null as FileValue<T>);
    } else if (Array.isArray(value)) {
      const files = [...value];
      files.splice(index, 1);
      onChange(files as FileValue<T>);
    }
  };

  const renderPreview = (file: File, preview: { url: string; type: string }) => {
    if (preview.type === "image")
      return <img src={preview.url} className="w-full h-full object-cover" />;

    if (file.type === "application/pdf")
      return <HiDocument className="w-8 h-8 text-gray-600" />;

    if (file.type.includes("word"))
      return <HiDocumentText className="w-8 h-8 text-gray-600" />;

    return <span className="text-xs text-gray-500">{file.name}</span>;
  };

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`
          flex cursor-pointer flex-col items-center justify-center
          rounded-lg border border-dashed px-4 py-6 text-sm
          ${styles.border} ${styles.bg}
          ${isDragging ? "border-brand bg-white" : ""}
        `}
      >
        <HiUpload className={`mb-2 h-6 w-6 ${styles.icon}`} />
        <p>
          <span className="text-brand font-medium">Click to upload</span> or drag & drop
        </p>

        <input
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </label>

      {value && previews.length > 0 && (
        <div className="mt-2 flex gap-2 flex-wrap">
          {(Array.isArray(value) ? value : [value]).map((file, i) => (
            <div
              key={i}
              className="relative w-20 h-20 border rounded bg-gray-50 flex items-center justify-center overflow-hidden"
            >
              {renderPreview(file, previews[i])}
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-[2px]"
              >
                <HiX className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {(helperText || errorText || internalError) && (
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">{errorText || internalError}</span>
          <span className="text-gray-400">{helperText}</span>
        </div>
      )}
    </div>
  );
}

export default memo(MaterialFile);
