"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';

export function ZodValidation() {
  const [apiResponse, setApiResponse] = useState<any>(null);

  // User registration schema
  const userSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    age: z.number().min(18, 'Must be at least 18 years old').max(120, 'Invalid age'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    role: z.enum(['user', 'admin', 'moderator']),
    terms: z.boolean(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }).refine((data) => data.terms === true, {
    message: "You must accept the terms and conditions",
    path: ["terms"],
  });

  type UserFormData = z.infer<typeof userSchema>;

  const form = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: '',
      email: '',
      age: 18,
      password: '',
      confirmPassword: '',
      role: 'user',
      terms: false,
    },
  });

  const onSubmit = (data: UserFormData) => {
    console.log('Form submitted:', data);
    setApiResponse({ success: true, message: 'User registered successfully!', data });
  };

  const codeExamples = {
    basicSchema: `import { z } from 'zod';

// Basic schema definition
const UserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  age: z.number().min(18, 'Must be at least 18 years old'),
  role: z.enum(['user', 'admin', 'moderator']),
});

// Type inference
type User = z.infer<typeof UserSchema>;

// Validation
const result = UserSchema.safeParse(userData);
if (result.success) {
  console.log('Valid data:', result.data);
} else {
  console.log('Errors:', result.error.errors);
}`,

    formValidation: `"use client";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
});

export function MyForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  const onSubmit = (data) => {
    console.log(data); // Type-safe!
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* form fields */}
    </form>
  );
}`,

    apiValidation: `// API Route validation
import { z } from 'zod';
import { NextRequest, NextResponse } from 'next/server';

const CreateUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().min(18),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = CreateUserSchema.parse(body);
    
    // Process the validated data
    const user = await createUser(validatedData);
    
    return NextResponse.json({ success: true, user });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid data', details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}`,

    advancedValidation: `import { z } from 'zod';

// Advanced schema with custom validations
const AdvancedUserSchema = z.object({
  name: z.string()
    .min(2, 'Too short')
    .max(50, 'Too long')
    .regex(/^[a-zA-Z\s]+$/, 'Only letters and spaces allowed'),
  
  email: z.string()
    .email('Invalid email')
    .refine((email) => email.endsWith('@company.com'), {
      message: 'Must be a company email',
    }),
  
  password: z.string()
    .min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'Must contain uppercase letter')
    .regex(/[0-9]/, 'Must contain number'),
  
  confirmPassword: z.string(),
  
  preferences: z.object({
    theme: z.enum(['light', 'dark']),
    notifications: z.boolean(),
    language: z.string().default('en'),
  }),
  
  tags: z.array(z.string()).min(1, 'At least one tag required'),
  
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});`
  };

  return (
    <div className="space-y-8">
      {/* Overview */}
      
      {/* Interactive Examples */}
      <Tabs defaultValue="form-demo" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="form-demo">Live Form Demo</TabsTrigger>
          
          <TabsTrigger value="api-validation">API Validation</TabsTrigger>
        </TabsList>

        <TabsContent value="form-demo">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Form Validation</CardTitle>
              <CardDescription>
                Try submitting the form with invalid data to see Zod validation in action
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Age</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="25" 
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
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
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Role</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a role" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="user">User</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="moderator">Moderator</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="terms"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>
                                Accept terms and conditions
                              </FormLabel>
                              <FormDescription>
                                You agree to our Terms of Service and Privacy Policy.
                              </FormDescription>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full">
                        Register
                      </Button>
                    </form>
                  </Form>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Validation Results:</h4>
                  <div className="space-y-3">
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h5 className="font-medium mb-2">Form State:</h5>
                      <div className="text-sm space-y-1">
                        <div>Valid: {form.formState.isValid ? '✅' : '❌'}</div>
                        <div>Errors: {Object.keys(form.formState.errors).length}</div>
                        <div>Touched: {Object.keys(form.formState.touchedFields).length}</div>
                      </div>
                    </div>

                    {Object.keys(form.formState.errors).length > 0 && (
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-medium mb-2 text-red-700">Current Errors:</h5>
                        <div className="text-sm space-y-1">
                          {Object.entries(form.formState.errors).map(([key, error]) => (
                            <div key={key} className="text-red-600">
                              <strong>{key}:</strong> {error?.message}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {apiResponse && (
                      <div className={`p-4 rounded-lg ${apiResponse.success ? 'bg-green-50' : 'bg-red-50'}`}>
                        <h5 className={`font-medium mb-2 ${apiResponse.success ? 'text-green-700' : 'text-red-700'}`}>
                          API Response:
                        </h5>
                        <pre className="text-sm overflow-x-auto">
                          {JSON.stringify(apiResponse, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        

        <TabsContent value="api-validation">
          <Card>
            <CardHeader>
              <CardTitle>API Route Validation</CardTitle>
              <CardDescription>
                Secure your API endpoints with Zod validation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                <code>{codeExamples.apiValidation}</code>
              </pre>

              <div className="mt-6">
                <h4 className="font-semibold mb-3">Benefits of API Validation:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Security</span>
                    </div>
                    <p className="text-sm text-slate-600">Prevent malicious or malformed data from reaching your application logic.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Type Safety</span>
                    </div>
                    <p className="text-sm text-slate-600">Ensure your API handlers receive the expected data types.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Error Handling</span>
                    </div>
                    <p className="text-sm text-slate-600">Get detailed error messages for debugging and user feedback.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Documentation</span>
                    </div>
                    <p className="text-sm text-slate-600">Schemas serve as living documentation for your API contracts.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

       
      </Tabs>

    
    </div>
  );
}