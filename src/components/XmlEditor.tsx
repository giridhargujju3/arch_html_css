import { useState } from "react";
import { Copy, Download, RotateCcw, FileText } from "lucide-react";

interface XmlEditorProps {
  content: string;
  onChange: (content: string) => void;
}

export const XmlEditor = ({ content, onChange }: XmlEditorProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(content);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      alert("XML copied to clipboard!");
    } catch (error) {
      alert("Failed to copy XML");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'architecture.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert("XML file downloaded!");
  };

  const handleSave = () => {
    onChange(editContent);
    setIsEditing(false);
    alert("XML updated!");
  };

  const handleReset = () => {
    setEditContent(content);
    setIsEditing(false);
  };

  const formatXml = (xml: string): string => {
    if (!xml) return '';
    
    // Simple XML formatting
    let formatted = xml.replace(/></g, '>\n<');
    const lines = formatted.split('\n');
    let indent = 0;
    const indentSize = 2;
    
    return lines
      .map(line => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        
        if (trimmed.startsWith('</')) {
          indent = Math.max(0, indent - indentSize);
        }
        
        const result = ' '.repeat(indent) + trimmed;
        
        if (trimmed.startsWith('<') && !trimmed.startsWith('</') && !trimmed.endsWith('/>')) {
          indent += indentSize;
        }
        
        return result;
      })
      .join('\n');
  };

  const getXmlStats = () => {
    if (!content) return { lines: 0, chars: 0, elements: 0 };
    
    const lines = content.split('\n').length;
    const chars = content.length;
    const elements = (content.match(/<[^/][^>]*>/g) || []).length;
    
    return { lines, chars, elements };
  };

  const stats = getXmlStats();
  const formattedXml = formatXml(isEditing ? editContent : content);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Editor Header */}
      <div className="flex items-center justify-between mb-4 p-3 bg-secondary/20 rounded flex-shrink-0">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-primary" />
          <span className="font-medium">XML Code</span>
          {content && (
            <div className="flex gap-2">
              <span className="badge badge-secondary text-xs">
                {stats.lines} lines
              </span>
              <span className="badge badge-secondary text-xs">
                {stats.elements} elements
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button className="btn btn-outline btn-sm" onClick={handleReset}>
                <RotateCcw className="icon" />
              </button>
              <button className="btn btn-primary btn-sm" onClick={handleSave}>
                Save
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-outline btn-sm" onClick={handleCopy} disabled={!content}>
                <Copy className="icon" />
              </button>
              <button className="btn btn-outline btn-sm" onClick={handleDownload} disabled={!content}>
                <Download className="icon" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* XML Content */}
      <div className="card flex-1 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f9fafb, #e5e7eb)' }}>
        {content ? (
          <div className="scroll-area h-full w-full">
            {isEditing ? (
              <div className="p-4 h-full">
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full h-full min-h-[400px] bg-transparent border-none outline-none font-mono text-sm resize-none"
                  spellCheck={false}
                />
              </div>
            ) : (
              <div className="p-4 h-full">
                <pre
                  className="text-sm font-mono text-foreground whitespace-pre-wrap break-all leading-relaxed"
                >
                  {formattedXml}
                </pre>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-center p-8">
            <div>
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No XML Content</h3>
              <p className="text-muted-foreground">
                Upload an XML or DrawIO file to view and edit the code
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Edit Toggle */}
      {content && !isEditing && (
        <button
          className="btn btn-outline mt-4 w-full flex-shrink-0"
          onClick={() => {
            setEditContent(content);
            setIsEditing(true);
          }}
        >
          Edit XML Code
        </button>
      )}
    </div>
  );
};