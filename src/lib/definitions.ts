export type Student = {
  id: string;
  name: string;
  email: string;
  background: 'Mechanical' | 'Civil' | 'Computer Science' | 'Electronics' | 'Business' | 'Other';
  registeredAt: Date;
};

export type User = {
  id: string;
  email: string;
  passwordHash: string;
};
