import React from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Profile from './profile';

export default function Home() {
  return (
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  );
}