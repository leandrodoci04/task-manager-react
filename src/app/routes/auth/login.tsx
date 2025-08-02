'use client'

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { LoginFormSchema } from '@/lib/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button.tsx';
import google from '@/assets/images/google.svg';

const Login = () => {
  const form = useForm<z.infer<typeof LoginFormSchema>>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof LoginFormSchema>) {
    console.log(values);
  }

  return (
    <div className="flex flex-col flex-1 justify-between items-center mt-24 mx-auto max-w-3xl">
      <div className="bg-white p-10 rounded-lg space-y-5 shadow-2xl">
        <h2 className="font-bold text-4xl mb-2">Welcome back</h2>
        <p className="text-gray">
          Enter your email and password to access your account
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="grid gap-2">
                  <FormLabel htmlFor="email">Email</FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      placeholder="example@email.com"
                      type="email"
                      autoComplete="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="grid gap-2">
                  <div className="flex justify-between items-center">
                    <FormLabel htmlFor="password">Password</FormLabel>
                    <Link
                      to="#"
                      className="ml-auto inline-block text-sm underline"
                    >
                      Forgot your password?
                    </Link>
                  </div>
                  <FormControl>
                    <Input
                      id="password"
                      placeholder="password..."
                      type="password"
                      autoComplete="current-password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Login
            </Button>
            <Button variant="outline" className="w-full">
              <img src={google} alt="" width={16} height={16} />
              Login with Google
            </Button>
          </form>
        </Form>
      </div>
      <div className='mt-4 text-center text-sm'>
        Don&apos;t have an account? <Link to="/auth/register" className='underline text-secondary'>Sign up</Link>
      </div>
    </div>
  );
};
export default Login;
