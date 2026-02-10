
export enum FitnessGoal {
  HYPERTROPHY = 'Hipertrofia (Ganho de Massa)',
  STRENGTH = 'Força Bruta',
  ENDURANCE = 'Resistência Física',
  WEIGHT_LOSS = 'Emagrecimento / Definição',
  GENERAL_FITNESS = 'Saúde e Bem-estar'
}

export enum ExperienceLevel {
  BEGINNER = 'Iniciante (Nunca treinei ou parei há muito tempo)',
  INTERMEDIATE = 'Intermediário (Já treino há alguns meses)',
  ADVANCED = 'Avançado (Treino consistente há mais de 1 ano)'
}

export interface WorkoutFormData {
  goal: FitnessGoal;
  level: ExperienceLevel;
  daysPerWeek: number;
  availableEquipment: string[];
  focusAreas: string[];
  notes?: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  notes: string;
}

export interface WorkoutDay {
  dayName: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id?: string;
  createdAt?: string;
  routineName: string;
  summary: string;
  weeklySchedule: WorkoutDay[];
  proTips: string[];
}
