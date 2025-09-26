import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileImage, FileCode, CheckCircle } from "lucide-react";

interface UploadedFiles {
  image?: File;
  xml?: File;
}

interface FileUploaderProps {
  onFilesUploaded: (files: UploadedFiles) => void;
}

export const FileUploader = ({ onFilesUploaded }: FileUploaderProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFiles>({});

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadedFiles = { ...uploadedFiles };
    
    acceptedFiles.forEach((file) => {
      if (file.type.startsWith('image/')) {
        newFiles.image = file;
        console.log(`Image uploaded: ${file.name}`);
      } else if (file.name.endsWith('.xml') || file.name.endsWith('.drawio')) {
        newFiles.xml = file;
        console.log(`XML file uploaded: ${file.name}`);
      } else {
        console.error(`Unsupported file type: ${file.name}`);
      }
    });

    setUploadedFiles(newFiles);
    onFilesUploaded(newFiles);
  }, [uploadedFiles, onFilesUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.svg'],
      'application/xml': ['.xml'],
      'text/xml': ['.xml'],
      'application/octet-stream': ['.drawio']
    },
    multiple: true
  });

  const clearFiles = () => {
    setUploadedFiles({});
    onFilesUploaded({});
    console.log("Files cleared");
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`card flex-1 border-2 border-dashed cursor-pointer transition-all duration-300
          ${isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
          }
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <Upload className={`w-16 h-16 mb-4 transition-colors duration-300 ${
            isDragActive ? 'text-primary' : 'text-muted-foreground'
          }`} />
          
          {isDragActive ? (
            <p className="text-lg font-medium text-primary">Drop files here...</p>
          ) : (
            <>
              <h3 className="text-lg font-semibold mb-2">Upload Architecture Files</h3>
              <p className="text-muted-foreground mb-4">
                Drag & drop your files here, or click to browse
              </p>
              <div className="flex flex-wrap gap-2 justify-center text-sm text-muted-foreground">
                <span className="bg-secondary px-2 py-1 rounded">PNG, JPG, SVG</span>
                <span className="bg-secondary px-2 py-1 rounded">XML, DrawIO</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Uploaded Files Display */}
      {(uploadedFiles.image || uploadedFiles.xml) && (
        <div className="card p-4" style={{ backgroundColor: '#f9fafb' }}>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium">Uploaded Files</h4>
            <button className="btn btn-outline btn-sm" onClick={clearFiles}>
              Clear All
            </button>
          </div>
          
          <div className="space-y-2">
            {uploadedFiles.image && (
              <div className="flex items-center gap-3 p-2 bg-background/50 rounded">
                <FileImage className="w-5 h-5 text-accent" />
                <span className="flex-1 text-sm truncate">{uploadedFiles.image.name}</span>
                <CheckCircle className="w-4 h-4 text-green-500" />
              </div>
            )}
            
            {uploadedFiles.xml && (
              <div className="flex items-center gap-3 p-2 bg-background/50 rounded">
                <FileCode className="w-5 h-5 text-primary" />
                <span className="flex-1 text-sm truncate">{uploadedFiles.xml.name}</span>
                <CheckCircle className="w-4 h-4 text-green-500" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};