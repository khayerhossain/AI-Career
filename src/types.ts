// Type definitions for the application

export type Bindings = {
  DB: D1Database;
  OPENAI_API_KEY?: string;
};

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: number;
  user_id: number;
  title: string;
  personal_info: string;
  education: string;
  experience: string;
  skills: string;
  ai_generated_content: string;
  created_at: string;
  updated_at: string;
}

export interface StudyPlan {
  id: number;
  user_id: number;
  title: string;
  subjects: string;
  goals: string;
  schedule: string;
  tasks: string;
  progress: number;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: number;
  user_id: number;
  message: string;
  response: string;
  category: string;
  created_at: string;
}

export interface UserSettings {
  id: number;
  user_id: number;
  ai_style: string;
  notifications_enabled: number;
  theme: string;
  created_at: string;
  updated_at: string;
}

export interface JWTPayload {
  userId: number;
  email: string;
  exp: number;
}
