
export interface Program {
  id: string;
  title: string;
  description: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  level: string;
  status: string;
  // UI helper fields
  imageUrl?: string;
  timeRange?: string;
  equipment?: string;
  tags?: string[];
  isRecommended?: boolean;
}

export interface Workout {
  id: string;
  title: string;
  category: string;
  target: string;
  duration: string;
  imageUrl: string;
  level?: string;
  equipment?: string;
  description?: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  target: string;
  level: string;
  image: string;
  video: string;
  cues: string[];
}

export interface Playlist {
  id: string;
  title: string;
  exercises: Exercise[];
  imageUrl: string;
  category: string;
}

export type PlayableContent = Program | Workout | Playlist;

export interface Day {
  name: string;
  date: number;
  isSelected?: boolean;
}
