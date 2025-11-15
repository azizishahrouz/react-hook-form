'use client';
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'At least 8 characters'),
});

type FormField = z.infer<typeof schema>;

export const InputField = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormField>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormField> = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      throw new Error('Email already taken');
      console.log(data);
    } catch {
      setError('root', { message: 'This email is already taken' });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:to-gray-900 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 dark:border-gray-800 p-8 sm:p-10 space-y-6 transition-all duration-300"
      >
     
        <h2 className="text-3xl font-semibold text-center 
                       bg-linear-to-r
                      from-blue-600 to-purple-600 
                       bg-clip-text text-transparent">
              Sign In
         </h2>

        {/* Email */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="you@example.com"
            className={`w-full rounded-xl border px-4 py-3 text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-900 shadow-sm focus:shadow-md transition-all duration-300
              ${
                errors.email
                  ? 'border-red-500 focus:ring-2 focus:ring-red-400'
                  : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
              }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
   
        {/* Password */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Password
          </label>
          <input
            {...register('password')}
            type="password"
            placeholder="••••••••"
            className={`w-full rounded-xl border px-4 py-3 text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-900 shadow-sm focus:shadow-md transition-all duration-300
              ${
                errors.password
                  ? 'border-red-500 focus:ring-2 focus:ring-red-400'
                  : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
              }`}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit */}
       <button
        disabled={isSubmitting}
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 cursor-pointer"
          >
        {isSubmitting ? 'Loading...' : 'Login'}
        </button>
        {/* خطای کلی */}
        {errors.root && (
          <p className="text-center text-red-500 mt-3">
            {errors.root.message}
          </p>
        )}
      </form>
    </div>
  );
};
