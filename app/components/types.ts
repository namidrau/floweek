export interface Task {
  id: number;
  name: string;
  energy: number;
  duration: number;
  time?: string;
  done: boolean;
  category?: string;
  priority?: string;
  notes?: string;
  day: string;
  fixed: boolean;
}

export interface Day {
  id: number;
  name: string;
  fullName: string;
  energy: number;
}

export interface NewTask {
  name: string;
  energy: number;
  duration: number;
  time: string;
  day: number;
  category: string;
  priority: string;
  notes: string;
}

export interface Motivation {
  text: string;
  icon: string;
  color: string;
}

export interface WeekData {
  meta: {
    version: string;
    generatedAt: string;
    user: {
      id: number;
      name: string;
    };
  };
  week: {
    days: Day[];
    tasks: Task[];
  };
  settings: {
    theme: string;
    language: string;
    energyScale: number;
    defaultTaskDuration: number;
    defaultTaskEnergy: number;
  };
}
