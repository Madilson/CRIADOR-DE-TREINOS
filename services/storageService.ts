
import type { Workout, Student, Teacher } from '../types';

const STORAGE_KEY = 'intelligentWorkoutBuilderData_v3';

interface AppData {
  students: Student[];
  workouts: Record<string, Workout[]>;   // Key: studentId
  // FIX: Add teachers array to AppData to store teacher profiles.
  teachers: Teacher[];
}

function getAppData(): AppData {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    // FIX: Initialize teachers array if it doesn't exist.
    return data ? JSON.parse(data) : { students: [], workouts: {}, teachers: [] };
  } catch (error) {
    console.error("Falha ao analisar os dados do aplicativo do localStorage", error);
    // FIX: Initialize teachers array in fallback object.
    return { students: [], workouts: {}, teachers: [] };
  }
}

function setAppData(data: AppData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Falha ao salvar os dados do aplicativo no localStorage", error);
  }
}

// Student Functions
export function getStudents(): Student[] {
  const data = getAppData();
  return data.students || [];
}

export function addStudent(studentName: string): Student {
  const data = getAppData();
  const newStudent: Student = {
    id: crypto.randomUUID(),
    name: studentName,
  };
  if (!data.students) {
    data.students = [];
  }
  data.students.push(newStudent);
  data.workouts[newStudent.id] = [];
  setAppData(data);
  return newStudent;
}

export function deleteStudent(studentId: string): void {
  const data = getAppData();
  if (data.students) {
    data.students = data.students.filter(s => s.id !== studentId);
    delete data.workouts[studentId]; // Also delete student's workouts
    setAppData(data);
  }
}

// FIX: Add and export addTeacher function to resolve the error in UserAuth.tsx.
export function addTeacher(teacherName: string): Teacher {
  const data = getAppData();
  if (!data.teachers) {
    data.teachers = [];
  }

  const existingTeacher = data.teachers.find(t => t.name.toLowerCase() === teacherName.toLowerCase());
  if (existingTeacher) {
      return existingTeacher;
  }

  const newTeacher: Teacher = {
    id: crypto.randomUUID(),
    name: teacherName,
  };
  data.teachers.push(newTeacher);
  setAppData(data);
  return newTeacher;
}


// Workout Functions
export function getWorkouts(studentId: string): Workout[] {
  const data = getAppData();
  return data.workouts[studentId] || [];
}

export function saveWorkout(studentId: string, workout: Workout): Workout {
    const data = getAppData();
    if (!data.workouts[studentId]) {
        data.workouts[studentId] = [];
    }
    
    const workoutToSave = { ...workout, id: workout.id || crypto.randomUUID() };
    
    const existingWorkoutIndex = data.workouts[studentId].findIndex(w => w.id === workoutToSave.id);

    if (existingWorkoutIndex > -1) {
        data.workouts[studentId][existingWorkoutIndex] = workoutToSave;
    } else {
        data.workouts[studentId].push(workoutToSave);
    }
    
    setAppData(data);
    return workoutToSave;
}

export function deleteWorkout(studentId: string, workoutId: string): void {
  const data = getAppData();
  if (data.workouts[studentId]) {
    data.workouts[studentId] = data.workouts[studentId].filter(w => w.id !== workoutId);
    setAppData(data);
  }
}
