import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import type { RootState } from '../../store';
import { selectTemplate } from '../../store/slices/templateSlice';
import { templateRegistry } from '../../templates/registry';

// Sample data so the preview thumbnails look populated
const sampleResume = {
  personal: {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@email.com',
    phone: '+1 555 010 0100',
    address: 'San Francisco, CA',
    linkedIn: 'linkedin.com/in/janedoe',
    website: 'janedoe.dev',
    profilePictureUrl: '',
  },
  summary:
    'Senior software engineer with 8+ years of experience building scalable web applications and leading cross-functional teams.',
  experiences: [
    { id: 'e1', title: 'Senior Engineer', company: 'Acme Corp', startDate: 'Jan 2021', endDate: 'Present', description: 'Led a team of 5 engineers to deliver critical product features on time.' },
    { id: 'e2', title: 'Software Engineer', company: 'Startup Inc', startDate: 'Mar 2018', endDate: 'Dec 2020', description: 'Built and maintained core API services.' },
  ],
  education: [
    { id: 'ed1', institution: 'MIT', degree: 'B.Sc. Computer Science', startDate: '2014', endDate: '2018', description: '' },
  ],
  skills: [
    { id: 's1', name: 'TypeScript' }, { id: 's2', name: 'React' },
    { id: 's3', name: 'Node.js' }, { id: 's4', name: 'PostgreSQL' },
  ],
  projects: [
    { id: 'p1', name: 'Open Source CLI', description: 'A developer productivity tool with 2k GitHub stars.' },
  ],
  languages: [
    { id: 'l1', name: 'English', level: 5 },
    { id: 'l2', name: 'French', level: 3 },
  ],
  awards: [
    { id: 'a1', title: 'Hackathon Winner', institution: 'TechConf', year: '2022' },
  ],
};


// Renders a scaled-down, non-interactive A4 thumbnail of the template
const TemplateThumbnail: React.FC<{ component: React.FC<any>; styleProps: Record<string, string> }> = ({
  component: Template,
  styleProps,
}) => {
  // A4 @ 96 dpi ≈ 794 × 1123 px; we render at that size and scale to fit the card
  const TEMPLATE_W = 794;
  const CARD_W = 360; // approximate rendered card content width
  const scale = CARD_W / TEMPLATE_W;
  const cardHeight = Math.round(1123 * scale); // maintain A4 aspect ratio

  return (
    <div
      className="relative overflow-hidden w-full bg-white"
      style={{ height: cardHeight }}
    >
      <div
        style={{
          width: TEMPLATE_W,
          transformOrigin: 'top left',
          transform: `scale(${scale})`,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <Template resume={sampleResume} style={styleProps} />
      </div>
    </div>
  );
};

const TemplatesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state: RootState) => state.template.selected);
  const style = useAppSelector((state: RootState) => state.style);
  const navigate = useNavigate();

  const handleSelect = (key: string) => {
    dispatch(selectTemplate(key));
    navigate('/resume/create');
  };

  const styleProps = {
    '--primary-color': style.primaryColor,
    '--secondary-color': style.secondaryColor,
    '--text-color': style.textColor,
    '--background-color': style.backgroundColor,
    '--sidebar-bg': '#2f3e4e',
  } as Record<string, string>;

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Choose a Template</h1>
        <p className="mt-1 text-gray-500 text-sm">
          Pick a design that suits your style. You can change it any time.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
        {templateRegistry.map(t => {
          const isSelected = selected === t.key;
          return (
            <div
              key={t.key}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white shadow-sm transition-all duration-200 hover:shadow-lg"
              style={{
                outline: isSelected ? `2.5px solid ${style.primaryColor}` : '2.5px solid transparent',
              }}
            >
              {/* Preview thumbnail */}
              <div className="relative">
                <TemplateThumbnail component={t.component} styleProps={styleProps} />

                {/* Selected badge */}
                {isSelected && (
                  <div
                    className="absolute top-3 right-3 flex items-center gap-1 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow"
                    style={{ backgroundColor: style.primaryColor }}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Selected
                  </div>
                )}

                {/* Hover overlay with quick-select */}
                {!isSelected && (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-snug max-w-[180px]">{t.description}</p>
                </div>
                <button
                  onClick={() => handleSelect(t.key)}
                  className="shrink-0 text-sm font-semibold px-4 py-1.5 rounded-lg transition-opacity duration-150"
                  style={
                    isSelected
                      ? { backgroundColor: style.primaryColor, color: '#fff', border: 'none' }
                      : { backgroundColor: 'transparent', color: style.primaryColor, border: `1.5px solid ${style.primaryColor}` }
                  }
                >
                  {isSelected ? 'Edit resume' : 'Use this'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TemplatesPage;
