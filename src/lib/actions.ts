'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { addStudent, getAdminUser } from '@/lib/data';

const StudentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  background: z.enum(['Mechanical', 'Civil', 'Computer Science', 'Electronics', 'Business', 'Other']),
});

export async function registerStudent(data: z.infer<typeof StudentSchema>) {
  try {
    const validatedData = StudentSchema.parse(data);
    await addStudent(validatedData);
    return { success: true, message: 'Registration successful!' };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Invalid data provided.' };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    const { email, password } = Object.fromEntries(formData.entries());
    
    if (typeof email !== 'string' || typeof password !== 'string') {
        return 'Invalid form data.';
    }

    const user = await getAdminUser(email);
    if (!user) {
      return 'Invalid credentials.';
    }

    const passwordsMatch = await user.verify(password);

    if (!passwordsMatch) {
      return 'Invalid credentials.';
    }

    // Set a session cookie
    cookies().set('session', user.email, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // One week
      path: '/',
    });
    
  } catch (error) {
    if ((error as Error).message.includes('CredentialsSignin')) {
        return 'Invalid credentials.';
    }
    return 'An unexpected error occurred.';
  }

  redirect('/admin');
}

export async function logout() {
  cookies().delete('session');
  redirect('/login');
}
