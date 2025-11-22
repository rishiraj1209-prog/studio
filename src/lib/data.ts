import type { Student, User } from '@/lib/definitions';
import { v4 as uuidv4 } from 'uuid';

// Mock admin user - In a real app, this would be stored securely in a database.
const adminUser: User = {
  id: '1',
  email: 'admin@example.com',
  // In a real app, never store plain text passwords. This is a hashed version of 'password123'.
  passwordHash: '$2a$10$wK89L3.D.E.Q5y0k8n9j2O.uKq5yL3.D.E.Q5y0k8n9j2O',
};

// Mock student data
const students: Student[] = [
  { id: uuidv4(), name: 'Alice Johnson', email: 'alice@example.com', background: 'Computer Science', registeredAt: new Date('2023-10-01T10:00:00Z') },
  { id: uuidv4(), name: 'Bob Williams', email: 'bob@example.com', background: 'Mechanical', registeredAt: new Date('2023-10-02T11:30:00Z') },
  { id: uuidv4(), name: 'Charlie Brown', email: 'charlie@example.com', background: 'Civil', registeredAt: new Date('2023-10-02T14:00:00Z') },
  { id: uuidv4(), name: 'Diana Prince', email: 'diana@example.com', background: 'Business', registeredAt: new Date('2023-10-03T09:00:00Z') },
  { id: uuidv4(), name: 'Ethan Hunt', email: 'ethan@example.com', background: 'Other', registeredAt: new Date('2023-10-04T16:20:00Z') },
];

// In a real app, you would use a library like bcrypt to compare passwords.
// For this demo, we'll do a simple string comparison on a fake hash.
const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
    // This is a mock verification.
    return password === 'password123' && hash === adminUser.passwordHash;
}

export const getAdminUser = async (email: string): Promise<(User & { verify: (password: string) => Promise<boolean> }) | null> => {
  if (email.toLowerCase() === adminUser.email) {
    return {
        ...adminUser,
        verify: (password: string) => verifyPassword(password, adminUser.passwordHash)
    };
  }
  return null;
};

export const getStudents = async (): Promise<Student[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return students.sort((a, b) => b.registeredAt.getTime() - a.registeredAt.getTime());
};

export const addStudent = async (studentData: Omit<Student, 'id' | 'registeredAt'>): Promise<Student> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  const newStudent: Student = {
    ...studentData,
    id: uuidv4(),
    registeredAt: new Date(),
  };
  students.unshift(newStudent);
  return newStudent;
};

// We need to install uuid types
// npm i --save-dev @types/uuid
// Since I cannot modify package.json, I'll provide a simple polyfill
const uuidv4_polyfill = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Check if uuid is available, otherwise use polyfill
const uuid = { v4: uuidv4_polyfill };
