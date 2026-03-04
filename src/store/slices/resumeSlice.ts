import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Define interfaces for each part of the resume
export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  linkedIn?: string;
  website?: string;
  profilePictureUrl?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface Language {
  id: string;
  name: string;
  level?: number;
}

export interface Award {
  id: string;
  title: string;
  institution?: string;
  year?: string;
}

export interface ResumeState {
  personal: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  languages: Language[];
  awards: Award[];
}

const initialState: ResumeState = {
  personal: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    linkedIn: '',
    website: '',
    profilePictureUrl: '',
  },
  summary: '',
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  languages: [],
  awards: [],
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    setPersonalInfo(state: ResumeState, action: any) {
      state.personal = action.payload;
    },
    setSummary(state: ResumeState, action: any) {
      state.summary = action.payload;
    },
    addExperience(state: ResumeState, action: any) {
      state.experiences.push({ id: uuidv4(), ...action.payload });
    },
    updateExperience(state: ResumeState, action: any) {
      const idx = state.experiences.findIndex(exp => exp.id === action.payload.id);
      if (idx !== -1) state.experiences[idx] = action.payload;
    },
    removeExperience(state: ResumeState, action: any) {
      state.experiences = state.experiences.filter(exp => exp.id !== action.payload);
    },
    reorderExperiences(state: ResumeState, action: any) {
      state.experiences = action.payload;
    },
    setExperiences(state: ResumeState, action: any) {
      state.experiences = action.payload;
    },
    addEducation(state: ResumeState, action: any) {
      state.education.push({ id: uuidv4(), ...action.payload });
    },
    updateEducation(state: ResumeState, action: any) {
      const idx = state.education.findIndex(ed => ed.id === action.payload.id);
      if (idx !== -1) state.education[idx] = action.payload;
    },
    removeEducation(state: ResumeState, action: any) {
      state.education = state.education.filter(ed => ed.id !== action.payload);
    },
    reorderEducation(state: ResumeState, action: any) {
      state.education = action.payload;
    },
    setEducation(state: ResumeState, action: any) {
      state.education = action.payload;
    },
    addSkill(state: ResumeState, action: any) {
      state.skills.push({ id: uuidv4(), ...action.payload });
    },
    updateSkill(state: ResumeState, action: any) {
      const idx = state.skills.findIndex(sk => sk.id === action.payload.id);
      if (idx !== -1) state.skills[idx] = action.payload;
    },
    removeSkill(state: ResumeState, action: any) {
      state.skills = state.skills.filter(sk => sk.id !== action.payload);
    },
    reorderSkills(state: ResumeState, action: any) {
      state.skills = action.payload;
    },
    setSkills(state: ResumeState, action: any) {
      state.skills = action.payload;
    },
    addProject(state: ResumeState, action: any) {
      state.projects.push({ id: uuidv4(), ...action.payload });
    },
    updateProject(state: ResumeState, action: any) {
      const idx = state.projects.findIndex(pr => pr.id === action.payload.id);
      if (idx !== -1) state.projects[idx] = action.payload;
    },
    removeProject(state: ResumeState, action: any) {
      state.projects = state.projects.filter(pr => pr.id !== action.payload);
    },
    reorderProjects(state: ResumeState, action: any) {
      state.projects = action.payload;
    },
    setProjects(state: ResumeState, action: any) {
      state.projects = action.payload;
    },
    // languages
    addLanguage(state: ResumeState, action: any) {
      state.languages.push({ id: uuidv4(), ...action.payload });
    },
    updateLanguage(state: ResumeState, action: any) {
      const idx = state.languages.findIndex(l => l.id === action.payload.id);
      if (idx !== -1) state.languages[idx] = action.payload;
    },
    removeLanguage(state: ResumeState, action: any) {
      state.languages = state.languages.filter(l => l.id !== action.payload);
    },
    reorderLanguages(state: ResumeState, action: any) {
      state.languages = action.payload;
    },
    setLanguages(state: ResumeState, action: any) {
      state.languages = action.payload;
    },
    // awards
    addAward(state: ResumeState, action: any) {
      state.awards.push({ id: uuidv4(), ...action.payload });
    },
    updateAward(state: ResumeState, action: any) {
      const idx = state.awards.findIndex(a => a.id === action.payload.id);
      if (idx !== -1) state.awards[idx] = action.payload;
    },
    removeAward(state: ResumeState, action: any) {
      state.awards = state.awards.filter(a => a.id !== action.payload);
    },
    reorderAwards(state: ResumeState, action: any) {
      state.awards = action.payload;
    },
    setAwards(state: ResumeState, action: any) {
      state.awards = action.payload;
    },
    resetResume() {
      return initialState;
    },
  },
});

export const {
  setPersonalInfo,
  setSummary,
  addExperience,
  updateExperience,
  removeExperience,
  reorderExperiences,
  addEducation,
  updateEducation,
  removeEducation,
  reorderEducation,
  addSkill,
  updateSkill,
  removeSkill,
  reorderSkills,
  addProject,
  updateProject,
  removeProject,
  reorderProjects,
  setExperiences,
  setEducation,
  setSkills,
  setProjects,
  addLanguage,
  updateLanguage,
  removeLanguage,
  reorderLanguages,
  setLanguages,
  addAward,
  updateAward,
  removeAward,
  reorderAwards,
  setAwards,
  resetResume,
} = resumeSlice.actions;

export default resumeSlice.reducer;
