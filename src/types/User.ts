export interface User {
  id: string;
  name: string;
  userType:'L1'|'L2'|'L3';
  designation:string;
  email: string;
  password: string;
  parentid?: string;
  department: string;
  location: string;
  spouseName?: string;
  age?: number;
  dob?: string;
  childrenNames?: string[];
  photoUrl?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
  subordinates: User[];
}

// Dummy export to ensure module has runtime exports for TypeScript isolatedModules
export const __type_marker = true;