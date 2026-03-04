export type PersonalInfoType = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  linkedIn?: string;
  website?: string;
  profilePictureUrl?: string;
};

export type ExperienceType = {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description?: string;
};

export type EducationType = {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  description?: string;
};

export type SkillType = {
  id: string;
  name: string;
  level?: number;
};

export type ProjectType = {
  id: string;
  name: string;
  description?: string;
  link?: string;
};

export type LanguageType = {
  id: string;
  name: string;
  level?: number; // 0-5 scale for proficiency dots, etc.
};

export type AwardType = {
  id: string;
  title: string;
  institution?: string;
  year?: string;
};

export type ResumeType = {
  personal: PersonalInfoType;
  summary: string;
  experiences: ExperienceType[];
  education: EducationType[];
  skills: SkillType[];
  projects: ProjectType[];
  languages?: LanguageType[];
  awards?: AwardType[];
};
