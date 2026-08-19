import * as React from "react";

export type UploadedFile = {
  name: string;
  size: number;
  type: string;
  url: string;
};

type UseUploadFileProps = {
  onUploadComplete?: (file: UploadedFile) => void;
  onUploadError?: (error: unknown) => void;
};

export function useUploadFile({ onUploadComplete, onUploadError }: UseUploadFileProps = {}) {
  const [uploadedFile, setUploadedFile] = React.useState<UploadedFile>();
  const [uploadingFile, setUploadingFile] = React.useState<File>();
  const [progress, setProgress] = React.useState(0);
  const [isUploading, setIsUploading] = React.useState(false);

  const uploadFile = React.useCallback(
    async (file: File) => {
      setIsUploading(true);
      setUploadingFile(file);

      try {
        const url = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();

          reader.onerror = () => reject(reader.error);
          reader.onload = () => {
            if (typeof reader.result === "string") {
              resolve(reader.result);
            } else {
              reject(new Error("Failed to read the selected file"));
            }
          };
          reader.readAsDataURL(file);
        });
        const localFile = {
          name: file.name,
          size: file.size,
          type: file.type,
          url,
        } satisfies UploadedFile;

        setProgress(100);
        setUploadedFile(localFile);
        onUploadComplete?.(localFile);

        return localFile;
      } catch (error) {
        onUploadError?.(error);
        throw error;
      } finally {
        setIsUploading(false);
        setUploadingFile(undefined);
      }
    },
    [onUploadComplete, onUploadError],
  );

  return {
    isUploading,
    progress,
    uploadedFile,
    uploadFile,
    uploadingFile,
  };
}
