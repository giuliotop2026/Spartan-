export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TRAINING = 'TRAINING',
  STUDY = 'STUDY',
  NUTRITION = 'NUTRITION',
  MASTER = 'MASTER',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  age: number;
  height: number;
  weight: number;
  bloodStatus: string; // "7"
  conditions: string[]; // "Dermatite seborroica"
  goal: string; // "Migliore versione in 3 mesi"
  education: string; // "Informatica, mancano 6 esami"
}

export interface TrainingExercise {
  name: string;
  reps: string;
  sets: number;
  description: string;
  progressionLevel: string; // e.g., "Step 1: Wall Pushups"
  videoQuery: string; // Query to find the video
}

export interface StudyTechnique {
  method: string;
  description: string;
  actionItem: string;
}

export interface Meal {
  name: string;
  timing: string;
  items: string[];
  purpose: string; // Why this helps (e.g., "Cooling for skin")
}

export interface NutritionPlan {
  totalCalories: number;
  macros: string;
  hydration: string;
  meals: Meal[];
  supplements: string[];
  mtcTip: string; // Specific MTC advice
}

export interface DailyPlan {
  day: number; // 1-90
  focus: string;
  workout: TrainingExercise[];
  studyTask: StudyTechnique;
  nutrition: NutritionPlan;
  lifestyleTip: string; 
}

export interface MasterResponse {
  message: string;
  plan?: DailyPlan;
  resourceLinks?: Array<{title: string, uri: string}>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  resources?: Array<{title: string, uri: string}>;
}