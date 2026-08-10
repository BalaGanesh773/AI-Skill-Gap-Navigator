export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  country?: string;
  education?: string;
  university?: string;
  experience_level?: "student" | "fresher" | "1-3 years" | "3-5 years" | "5+ years";
  current_skills?: string[];
  dream_career?: string;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: string;
  user_id: string;
  file_url: string;
  parsed_json: ParsedResume | null;
  uploaded_at: string;
}

export interface ParsedResume {
  name?: string;
  email?: string;
  skills: string[];
  projects: string[];
  experience: string[];
  education: string[];
  certifications: string[];
  languages: string[];
}

export interface Career {
  id: string;
  career_name: string;
  description: string;
  required_skills: string[];
}

export interface SkillAnalysis {
  id: string;
  user_id: string;
  career_id: string;
  current_skills: string[];
  missing_skills: string[];
  recommended_skills: string[];
  priority_score: Record<string, number>;
  readiness_score: number;
  created_at: string;
}

export interface RoadmapWeek {
  week: number;
  goals: string[];
  resources: { title: string; url: string; type: "free" | "paid"; level: "beginner" | "intermediate" | "advanced" }[];
  mini_project: string;
  quiz: string[];
  estimated_hours: number;
}

export interface LearningRoadmap {
  id: string;
  user_id: string;
  career_id: string;
  roadmap_json: RoadmapWeek[];
  created_at: string;
}

export interface ProgressItem {
  id: string;
  user_id: string;
  skill_name: string;
  completed: boolean;
  completed_at?: string;
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  required_skills: string[];
}

export interface InterviewSession {
  id: string;
  user_id: string;
  career_id: string;
  feedback_json: {
    questions: { question: string; type: string; answer?: string }[];
    communication_feedback: string;
    technical_accuracy: string;
    confidence_score: number;
    improvement_suggestions: string[];
  };
  created_at: string;
}
