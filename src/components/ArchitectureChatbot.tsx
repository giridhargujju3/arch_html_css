import { useState } from "react";
import { FileUploader } from "./FileUploader";
import { ArchitectureViewer } from "./ArchitectureViewer";
import { ChatInterface } from "./ChatInterface";
import { XmlEditor } from "./XmlEditor";
import { Upload, MessageSquare, FileText, Image } from "lucide-react";

interface UploadedFiles {
  image?: File;
  xml?: File;
}

export const ArchitectureChatbot = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFiles>({});
  const [xmlContent, setXmlContent] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("upload");
  const [rightTab, setRightTab] = useState<string>("chat");

  const handleFilesUploaded = (files: UploadedFiles) => {
    setUploadedFiles(files);
    if (files.xml) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setXmlContent(content);
        // Automatically switch to viewer tab when files are loaded
        setActiveTab("viewer");
      };
      reader.readAsText(files.xml);
    } else {
      // If no XML, switch to viewer
      setActiveTab("viewer");
    }
  };

  const hasFiles = !!(uploadedFiles.image || uploadedFiles.xml);

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-gradient-card p-4">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Architecture AI Chatbot
          </h1>
          <p className="text-muted-foreground mt-1">
            Upload your architecture diagrams and let AI help you modify them
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 container mx-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full overflow-hidden">
        {/* Left Panel - File Upload & Architecture Viewer */}
        <div className="card flex flex-col overflow-hidden" style={{ background: 'linear-gradient(145deg, #ffffff, #f9fafb)' }}>
          <div className="tabs flex-1 flex flex-col overflow-hidden">
            <div className="tab-list">
              <button
                className={`tab-trigger ${activeTab === 'upload' ? 'active' : ''}`}
                onClick={() => setActiveTab('upload')}
              >
                <Upload className="icon" />
                Upload
              </button>
              <button
                className={`tab-trigger ${activeTab === 'viewer' ? 'active' : ''}`}
                onClick={() => setActiveTab('viewer')}
              >
                <Image className="icon" />
                Viewer
              </button>
            </div>

            <div className="tab-content flex-1 p-4 overflow-hidden">
              {activeTab === 'upload' && (
                <FileUploader onFilesUploaded={handleFilesUploaded} />
              )}
              {activeTab === 'viewer' && (
                <ArchitectureViewer
                  imageFile={uploadedFiles.image}
                  xmlContent={xmlContent}
                  onXmlUpdate={setXmlContent}
                />
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Chat & XML Editor */}
        <div className="card flex flex-col overflow-hidden" style={{ background: 'linear-gradient(145deg, #ffffff, #f9fafb)' }}>
          <div className="tabs flex-1 flex flex-col overflow-hidden">
            <div className="tab-list">
              <button
                className={`tab-trigger ${rightTab === 'chat' ? 'active' : ''}`}
                onClick={() => setRightTab('chat')}
              >
                <MessageSquare className="icon" />
                Chat
              </button>
              <button
                className={`tab-trigger ${rightTab === 'xml' ? 'active' : ''}`}
                onClick={() => setRightTab('xml')}
              >
                <FileText className="icon" />
                XML Code
              </button>
            </div>

            <div className="tab-content flex-1 overflow-hidden">
              {rightTab === 'chat' && (
                <div className="h-full p-4">
                  <ChatInterface
                    hasFiles={hasFiles}
                    xmlContent={xmlContent}
                    onXmlUpdate={setXmlContent}
                  />
                </div>
              )}

              {rightTab === 'xml' && (
                <div className="flex-1 p-4 overflow-hidden">
                  <XmlEditor
                    content={xmlContent}
                    onChange={setXmlContent}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
