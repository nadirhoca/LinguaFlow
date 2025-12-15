export enum ProficiencyLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
  NATIVE = 'Native Speaker'
}

export enum AppMode {
  HOME = 'HOME',
  CONVERSATION = 'CONVERSATION',
  EXERCISE = 'EXERCISE'
}

export enum ExerciseType {
  READING = 'Reading Comprehension',
  VOCABULARY = 'Vocabulary Builder',
  GRAMMAR = 'Grammar Check'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ExerciseData {
  title: string;
  content: string;
  questions: {
    id: number;
    question: string;
    options: string[];
    answer: string;
  }[];
}

export interface VoiceConfig {
  name: string;
  label: string;
}

export const AVAILABLE_VOICES: VoiceConfig[] = [
  { name: 'Puck', label: 'Puck (Playful)' },
  { name: 'Kore', label: 'Kore (Calm)' },
  { name: 'Fenrir', label: 'Fenrir (Deep)' },
  { name: 'Charon', label: 'Charon (Formal)' },
  { name: 'Zephyr', label: 'Zephyr (Friendly)' },
];
