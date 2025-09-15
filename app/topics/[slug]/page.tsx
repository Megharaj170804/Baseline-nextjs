import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Code, Eye, Terminal } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { RoutingBasics } from '@/components/topics/routing-basics';
import { DynamicRouting } from '@/components/topics/dynamic-routing';
import { ZodValidation } from '@/components/topics/zod-validation';
import { ClientComponents } from '@/components/topics/client-components';
import { ServerComponents } from '@/components/topics/server-components';
import { APIRoutes } from '@/components/topics/api-routes';
import { PerformanceOptimization } from '@/components/topics/performance-optimization';
import { MongoDBIntegration } from '@/components/topics/mongodb-integration';

interface TopicData {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  component: React.ComponentType;
}

const topics: Record<string, TopicData> = {
  'routing-basics': {
    title: 'Next.js Baseline Exercises React Routing Implementation',
    description: 'Learn how to use Next.js App Router and page navigation',
    difficulty: 'Beginner',
    category: 'Fundamentals',
    component: RoutingBasics,
  },
  'dynamic-routing': {
    title: 'Dynamic Routing Implementation',
    description: 'Work with dynamic route parameters and catch-all routes',
    difficulty: 'Beginner',
    category: 'Fundamentals',
    component: DynamicRouting,
  },
  'zod-validation': {
    title: 'Zod Validation',
    description: 'Validate forms and API data with Zod schemas',
    difficulty: 'Intermediate',
    category: 'Data',
    component: ZodValidation,
  },
  'client-components': {
    title: 'Client Components',
    description: 'Fetch and render data with client-side components',
    difficulty: 'Beginner',
    category: 'Components',
    component: ClientComponents,
  },
  'server-components': {
    title: 'Server Components + Login',
    description: 'Render data on the server securely with authentication',
    difficulty: 'Intermediate',
    category: 'Components',
    component: ServerComponents,
  },
  'api-routes': {
    title: 'API Routes Implementation',
    description: 'Create and test Next.js API routes and endpoints',
    difficulty: 'Intermediate',
    category: 'Fundamentals',
    component: APIRoutes,
  },
  'performance-optimization': {
    title: 'Performance Optimization',
    description: 'Code-splitting, Dynamic Imports, Lazy Loading, and Suspense',
    difficulty: 'Advanced',
    category: 'Performance',
    component: PerformanceOptimization,
  },
  'mongodb-integration': {
    title: 'MongoDB Integration in Next.js',
    description: 'Database operations: Insert, Update, Delete with MongoDB',
    difficulty: 'Advanced',
    category: 'Database',
    component: MongoDBIntegration,
  },
};

const difficultyColors = {
  Beginner: 'bg-emerald-100 text-emerald-800',
  Intermediate: 'bg-blue-100 text-blue-800',
  Advanced: 'bg-purple-100 text-purple-800'
};

interface TopicPageProps {
  params: {
    slug: string;
  };
}

export default function TopicPage({ params }: TopicPageProps) {
  const topic = topics[params.slug];

  if (!topic) {
    notFound();
  }

  const TopicComponent = topic.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4 hover:bg-blue-50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Topics
            </Button>
          </Link>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge className={difficultyColors[topic.difficulty]}>
                  {topic.difficulty}
                </Badge>
                <Badge variant="secondary">
                  {topic.category}
                </Badge>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                {topic.title}
              </h1>
              <p className="text-lg text-slate-600">
                {topic.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TopicComponent />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(topics).map((slug) => ({
    slug,
  }));
}