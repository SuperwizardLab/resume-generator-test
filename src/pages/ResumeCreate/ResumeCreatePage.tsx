import React, { useRef } from 'react';
import EditorPanel from '../../components/editor/EditorPanel.tsx';
import PreviewArea from '../../components/preview/PreviewArea.tsx';
import { useAppSelector } from '../../hooks/useRedux';
import type { RootState } from '../../store';
import { useReactToPrint } from 'react-to-print';

const ResumeCreatePage: React.FC = () => {
  const resume = useAppSelector((state: RootState) => state.resume);
  const style = useAppSelector((state: RootState) => state.style);
  const templateKey = useAppSelector((state: RootState) => state.template.selected);

  const previewRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({
    contentRef: previewRef,
    documentTitle: 'resume',
  });

  return (
    <div className="flex overflow-hidden" style={{ height: 'calc(100vh - 3.5rem)' }}>
      {/* Left: editor — scrolls independently */}
      <div
        className="w-80 shrink-0 flex flex-col border-r bg-white"
        style={{ borderColor: style.secondaryColor }}
      >
        <div className="flex-1 overflow-y-auto p-4 min-h-0">
          <EditorPanel />
        </div>
        <div className="shrink-0 px-4 py-3 border-t bg-white" style={{ borderColor: '#e5e7eb' }}>
          <button
            onClick={handlePrint}
            className="w-full text-white py-2 rounded-lg font-medium text-sm"
            style={{ backgroundColor: style.primaryColor }}
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Right: live preview — scrolls independently */}
      <div
        className="flex-1 overflow-y-auto p-6 min-h-0"
        style={{ backgroundColor: '#f3f4f6' }}
      >
        <div className="max-w-[794px] mx-auto shadow-lg" ref={previewRef}>
          <PreviewArea resume={resume} style={style} templateKey={templateKey} />
        </div>
      </div>
    </div>
  );
};

export default ResumeCreatePage;
