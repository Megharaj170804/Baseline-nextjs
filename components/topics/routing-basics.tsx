"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Code, Play, ExternalLink } from 'lucide-react';

export function RoutingBasics() {
  const router = useRouter();
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const codeExamples = {
    appRouter: `// app/page.tsx (Home page)
export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <Link href="/about">Go to About</Link>
    </div>
  );
}`,
    
    linkComponent: `// Using Next.js Link component
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}`,

    programmaticNavigation: `// Using useRouter hook
"use client";
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();

  const handleSubmit = (data) => {
    // Process login
    router.push('/dashboard');
    // or router.replace('/dashboard') to replace history
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
    </form>
  );
}`,

    nestedRoutes: `// File structure for nested routes
app/
├── page.tsx          // "/"
├── about/
│   └── page.tsx      // "/about"
├── products/
│   ├── page.tsx      // "/products"
│   └── featured/
│       └── page.tsx  // "/products/featured"
└── dashboard/
    ├── layout.tsx    // Shared layout
    ├── page.tsx      // "/dashboard"
    └── settings/
        └── page.tsx  // "/dashboard/settings"`
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Link Component Navigation</CardTitle>
        <CardDescription>Using Next.js Link for navigation</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3">Code Example:</h4>
            <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
              <code>{codeExamples.linkComponent}</code>
            </pre>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Live Example:</h4>
            <nav className="space-x-4">
              <Link href="/" className="text-blue-600 hover:underline">Home</Link>
              <Link href="/about" className="text-blue-600 hover:underline">About</Link>
              <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
            </nav>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}