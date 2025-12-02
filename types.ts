
export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  sets: string;
  reps: string;
  weight: string;
  rest: string;
  notes: string;
}

export interface SuggestedExercise {
    name: string;
    muscleGroup: string;
}

export interface Workout {
  id: string;
  title: string;
  warmup: string;
  exercises: Exercise[];
}

export interface Student {
  id: string;
  name: string;
}

// FIX: Add Teacher interface to be used by UserAuth component and storageService.
export interface Teacher {
  id: string;
  name: string;
}
