// simple selectors; avoid toolkit createSelector type issues
import type { RootState } from './';

export const selectResume = (state: RootState) => state.resume;
export const selectStyle = (state: RootState) => state.style;
export const selectTemplate = (state: RootState) => state.template.selected;

// plain selectors for different sections
export const selectExperiences = (state: RootState) => state.resume.experiences;
export const selectEducation = (state: RootState) => state.resume.education;
export const selectSkills = (state: RootState) => state.resume.skills;
export const selectProjects = (state: RootState) => state.resume.projects;
export const selectLanguages = (state: RootState) => state.resume.languages;
export const selectAwards = (state: RootState) => state.resume.awards;
