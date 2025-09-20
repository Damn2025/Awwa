import { useState, useEffect } from 'react';
import type { User, AuthState } from '../types/User';
import { usersL1 } from '../data/sampleUsers';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    currentUser: null,
    subordinates: []
  });

  const login = (userId: string, password: string, userType: string): boolean => {
    const user = usersL1.find(
      u => u.email === userId && u.password === password && u.userType === userType
    );

    if (user) {
      const subordinates = getSubordinates(user);
      setAuthState({
        isAuthenticated: true,
        currentUser: user,
        subordinates
      });
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      currentUser: null,
      subordinates: []
    });
    localStorage.removeItem('currentUser');
  };

  const getSubordinates = (user: User): User[] => {
    if (user.userType === 'L1') {
      // L1 can see all L2 and L3 users under their hierarchy
      const directL2 = usersL1.filter(u => u.parentid === user.id);
      const allL3 = usersL1.filter((u: User) =>
        directL2.some((l2: User) => l2.id === u.parentid)
      );
      return [...directL2, ...allL3];
    } else if (user.userType === 'L2') {
      // L2 can see all L3 users under their control
      return usersL1.filter(u => u.parentid === user.id);
    }
    return []; // L3 users see no subordinates
  };

  const getAllAccessibleUsers = (): User[] => {
    if (!authState.currentUser) return [];
    return [authState.currentUser, ...authState.subordinates];
  };

  const updateUserData = (userId: string, newData: Partial<User>): boolean => {
    const accessibleUsers = getAllAccessibleUsers();
    const canEdit = accessibleUsers.some(u => u.id === userId);
    
    if (canEdit) {
      // In a real app, this would update the database
      console.log(`Updating user ${userId} data:`, newData);
      return true;
    }
    return false;
  };

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const user: User = JSON.parse(savedUser);
      const subordinates = getSubordinates(user);
      setAuthState({
        isAuthenticated: true,
        currentUser: user,
        subordinates
      });
    }
  }, []);

  return {
    ...authState,
    login,
    logout,
    getAllAccessibleUsers,
    updateUserData
  };
};