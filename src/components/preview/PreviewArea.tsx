import React, { useMemo, useEffect, useRef, useState } from 'react';
import { getTemplate } from '../../templates/registry';
import type { ResumeType } from '../../schema/resumeSchema';
import type { StyleState } from '../../store/slices/styleSlice';

interface PreviewAreaProps {
  resume: Partial<ResumeType>;
  style: StyleState;
  templateKey: string;
}

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

const GENERIC_FAMILIES = new Set(['sans-serif', 'serif', 'monospace', 'cursive', 'fantasy']);

const PreviewArea: React.FC<PreviewAreaProps> = ({ resume, style, templateKey }) => {
  const { component: Selected } = getTemplate(templateKey);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const fontFamily = style.fontFamily || 'sans-serif';

  // Dynamically load the Google Font when it changes
  useEffect(() => {
    if (GENERIC_FAMILIES.has(fontFamily)) return;
    const id = `gfont-${fontFamily.replace(/\s+/g, '-')}`;
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontFamily)}:wght@400;600;700&display=swap`;
    document.head.appendChild(link);
  }, [fontFamily]);

  // Scale the A4 page to fit the container width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / A4_WIDTH);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const styleObj = useMemo(() => ({
    '--primary-color': style.primaryColor || '#ec008c',
    '--secondary-color': style.secondaryColor || '#fc6767',
    '--text-color': style.textColor || '#000000',
    '--background-color': style.backgroundColor || '#ffffff',
    '--font-family': fontFamily,
    '--sidebar-bg': '#2f3e4e',
  }), [style, fontFamily]);

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <div
        className="preview-area shadow-lg"
        style={{
          width: A4_WIDTH,
          minHeight: A4_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          fontFamily,
          overflow: 'visible',
          backgroundColor: style.backgroundColor || '#ffffff',
        }}
      >
        <Selected resume={resume} style={styleObj} />
      </div>
    </div>
  );
};

export default React.memo(PreviewArea);
