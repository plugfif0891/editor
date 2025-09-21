import React, { useState } from 'react';
import { EditorModal } from './components/EditorModal';
import { FloatingEditorButton } from './components/FloatingEditorButton';
import { PreviewPanel } from './components/PreviewPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { PageData } from './types';
import { INITIAL_PAGE_DATA } from './constants';
import { downloadZip } from './services/exportService';

export type EditorSection = 'header' | 'product' | 'testimonials' | 'social' | 'styling';

const App: React.FC = () => {
  const [pageData, setPageData] = useLocalStorage<PageData>('pageData', INITIAL_PAGE_DATA);
  const [activeEditor, setActiveEditor] = useState<EditorSection | null>(null);

  const handleExportZip = () => {
    downloadZip(pageData);
  };
  
  const handleReset = () => {
    if (window.confirm('Você tem certeza que deseja redefinir todo o conteúdo para o padrão?')) {
        setPageData(INITIAL_PAGE_DATA);
    }
  };

  return (
    <div className="relative w-screen h-screen bg-gray-800 text-white font-sans">
      <PreviewPanel pageData={pageData} />
      
      <FloatingEditorButton
        onSelectSection={setActiveEditor}
        onExportZip={handleExportZip}
        onReset={handleReset}
      />

      {activeEditor && (
        <EditorModal
          activeSection={activeEditor}
          pageData={pageData}
          setPageData={setPageData}
          onClose={() => setActiveEditor(null)}
        />
      )}
    </div>
  );
};

export default App;
