import React, { useEffect, useCallback, useState } from 'react';

function debounce<T extends (...args: any[]) => void>(fn: T, ms: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

import { useForm, useFieldArray } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import type { RootState } from '../../store';
import {
  setPersonalInfo,
  setSummary,
  setExperiences,
  setEducation,
  setSkills,
  setProjects,
  setLanguages,
  setAwards,
} from '../../store/slices/resumeSlice';

import DesignTab from './sections/DesignTab';
import PersonalSection from './sections/PersonalSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import LanguagesSection from './sections/LanguagesSection';
import AwardsSection from './sections/AwardsSection';

const tabBtnCls = (active: boolean) =>
  `flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
    active ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-100 hover:text-gray-700'
  }`;

const EditorPanel: React.FC = () => {
  const [tab, setTab] = useState<'content' | 'design'>('content');
  const dispatch = useAppDispatch();
  const resume = useAppSelector((state: RootState) => state.resume);

  const initialResume = React.useRef(JSON.parse(JSON.stringify(resume)) as any);
  const { control, register, watch } = useForm({
    mode: 'onChange',
    shouldFocusError: false,
    defaultValues: initialResume.current,
  });

  const syncToStore = useCallback(
    debounce((values: any) => {
      if (!values) return;
      dispatch(setPersonalInfo(JSON.parse(JSON.stringify(values.personal))));
      dispatch(setSummary(values.summary));
      dispatch(setExperiences(JSON.parse(JSON.stringify(values.experiences || []))));
      dispatch(setEducation(JSON.parse(JSON.stringify(values.education || []))));
      dispatch(setSkills(JSON.parse(JSON.stringify(values.skills || []))));
      dispatch(setProjects(JSON.parse(JSON.stringify(values.projects || []))));
      dispatch(setLanguages(JSON.parse(JSON.stringify(values.languages || []))));
      dispatch(setAwards(JSON.parse(JSON.stringify(values.awards || []))));
    }, 200),
    [dispatch],
  );

  useEffect(() => {
    const subscription = watch(syncToStore);
    return () => subscription.unsubscribe();
  }, [watch, syncToStore]);

  const expArray = useFieldArray({ control, name: 'experiences' });
  const eduArray = useFieldArray({ control, name: 'education' });
  const skillArray = useFieldArray({ control, name: 'skills' });
  const projArray = useFieldArray({ control, name: 'projects' });
  const langArray = useFieldArray({ control, name: 'languages' });
  const awardArray = useFieldArray({ control, name: 'awards' });

  return (
    <form className="space-y-6 text-sm" onSubmit={e => e.preventDefault()}>
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg sticky top-0 z-10">
        <button type="button" className={tabBtnCls(tab === 'content')} onClick={() => setTab('content')}>Content</button>
        <button type="button" className={tabBtnCls(tab === 'design')} onClick={() => setTab('design')}>Design</button>
      </div>

      {tab === 'design' && <DesignTab />}

      {tab === 'content' && <>
        <PersonalSection register={register} />
        <SummarySection register={register} />
        <ExperienceSection register={register} expArray={expArray} />
        <EducationSection register={register} eduArray={eduArray} />
        <SkillsSection register={register} skillArray={skillArray} />
        <ProjectsSection register={register} projArray={projArray} />
        <LanguagesSection register={register} langArray={langArray} />
        <AwardsSection register={register} awardArray={awardArray} />
      </>}
    </form>
  );
};

export default EditorPanel;
