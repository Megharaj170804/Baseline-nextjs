
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Server, Shield, Database } from 'lucide-react';

export function ServerComponents() {
  const codeExamples = {
    basicServerComponent: `// app/users/page.tsx
import { User } from '@/types/user';

async function getUsers(): Promise<User[]> {
  // This runs on the server
  const response = await fetch('https://api.example.com/users', {
    headers: {
      'Authorization': Bearer ${process.env.API_SECRET}
    },
    // Next.js caching
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  
  return response.json();
}

export default async function UsersPage() {
  const users = await getUsers();
  
  return (
    <div>
      <h1>Users ({users.length})</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}`,

    withDatabase: `// app/dashboard/page.tsx
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

async function getDashboardData(userId: string) {
  const [user, posts, analytics] = await Promise.all([
    db.user.findUnique({ where: { id: userId } }),
    db.post.findMany({ 
      where: { authorId: userId },
      orderBy: { createdAt: 'desc' },
      take: 10
    }),
    db.analytics.aggregate({
      where: { userId },
      _sum: { views: true, likes: true }
    })
  ]);

  return { user, posts, analytics };
}

export default async function DashboardPage() {
  const currentUser = await getCurrentUser();
  
  if (!currentUser) {
    redirect('/login');
  }
  
  const { user, posts, analytics } = await getDashboardData(currentUser.id);
  
  return (
    <div>
      <h1>Welcome back, {user.name}!</h1>
      
      <div className="stats">
        <div>Total Posts: {posts.length}</div>
        <div>Total Views: {analytics._sum.views || 0}</div>
        <div>Total Likes: {analytics._sum.likes || 0}</div>
      </div>
      
      <div>
        <h2>Recent Posts</h2>
        {posts.map((post) => (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,

    authenticationMiddleware: `// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verify } from 'jsonwebtoken';

export function middleware(request: NextRequest) {
  // Check if it's a protected route
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    try {
      verify(token, process.env.JWT_SECRET!);
    } catch (error) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*']
};`
  };

  return (
    <div className="space-y-8">
      <Tabs defaultValue="basic-server" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic-server">Basic Server</TabsTrigger>
          <TabsTrigger value="with-database">With Database</TabsTrigger>
          <TabsTrigger value="authentication">Auth Middleware</TabsTrigger>
        </TabsList>

        <TabsContent value="basic-server">
          <Card>
            <CardHeader>
              <CardTitle>Basic Server Component</CardTitle>
              <CardDescription>
                Server-side data fetching with async components
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                <code>{codeExamples.basicServerComponent}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="with-database">
          <Card>
            <CardHeader>
              <CardTitle>Server Components with Database</CardTitle>
              <CardDescription>
                Direct database queries and user authentication
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                <code>{codeExamples.withDatabase}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="authentication">
          <Card>
            <CardHeader>
              <CardTitle>Authentication Middleware</CardTitle>
              <CardDescription>
                Protect routes with middleware and authentication checks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                <code>{codeExamples.authenticationMiddleware}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}