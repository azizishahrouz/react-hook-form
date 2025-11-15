'use client';
import React from 'react';
import { InputField } from './components/inputfield';

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient br from-gray-100 to-blue-100 dark:from-gray-900 dark:to-black">
      <InputField />
    </div>
  );
}
