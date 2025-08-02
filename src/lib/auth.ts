'use client'

import { z } from 'zod';

const LoginFormSchema = z.object({
  email: z.email('Invalid email').min(1, 'Required'),
  password: z.string().min(5, 'Required'),
});

export  {LoginFormSchema};