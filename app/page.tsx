"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Book } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface Topic {
  id: string;
  number: number;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Fundamentals' | 'Components' | 'Data' | 'Performance' | 'Database';
  slug: string;
}

const topics: Topic[] = [
  {
    id: '1',
    number: 1,
    title: 'Next.js Baseline Exercises React Routing Implementation',
    description: 'Learn how to use Next.js App Router and page navigation',
    difficulty: 'Beginner',
    category: 'Fundamentals',
    slug: 'routing-basics'
  },
  {
    id: '2',
    number: 2,
    title: 'Dynamic Routing Implementation',
    description: 'Work with dynamic route parameters and catch-all routes',
    difficulty: 'Beginner',
    category: 'Fundamentals',
    slug: 'dynamic-routing'
  },
  {
    id: '3',
    number: 3,
    title: 'Zod Validation',
    description: 'Validate forms and API data with Zod schemas',
    difficulty: 'Intermediate',
    category: 'Data',
    slug: 'zod-validation'
  },
  {
    id: '4',
    number: 4,
    title: 'Client Components',
    description: 'Fetch and render data with client-side components',
    difficulty: 'Beginner',
    category: 'Components',
    slug: 'client-components'
  },
  {
    id: '5',
    number: 5,
    title: 'Server Components + Login',
    description: 'Render data on the server securely with authentication',
    difficulty: 'Intermediate',
    category: 'Components',
    slug: 'server-components'
  },
  {
    id: '6',
    number: 6,
    title: 'API Routes Implementation',
    description: 'Create and test Next.js API routes and endpoints',
    difficulty: 'Intermediate',
    category: 'Fundamentals',
    slug: 'api-routes'
  },
  {
    id: '7',
    number: 7,
    title: 'Performance Optimization',
    description: 'Code-splitting, Dynamic Imports, Lazy Loading, and Suspense',
    difficulty: 'Advanced',
    category: 'Performance',
    slug: 'performance-optimization'
  },
  {
    id: '8',
    number: 8,
    title: 'MongoDB Integration in Next.js',
    description: 'Database operations: Insert, Update, Delete with MongoDB',
    difficulty: 'Advanced',
    category: 'Database',
    slug: 'mongodb-integration'
  }
];

const difficultyColors = {
  Beginner: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200',
  Intermediate: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
  Advanced: 'bg-purple-100 text-purple-800 hover:bg-purple-200'
};

const categoryColors = {
  Fundamentals: 'bg-blue-100 text-blue-700',
  Components: 'bg-purple-100 text-purple-700',
  Data: 'bg-orange-100 text-orange-700',
  Performance: 'bg-red-100 text-red-700',
  Database: 'bg-teal-100 text-teal-700'
};

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredTopics = topics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'All' || topic.difficulty === difficultyFilter;
    const matchesCategory = categoryFilter === 'All' || topic.category === categoryFilter;
    
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
              <Book className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Next.js Complete Course
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Master Next.js through interactive exercises. Each chapter includes hands-on demos and 
              practical examples to solidify your understanding.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search chapters..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex gap-3">
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-32 border-slate-300">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40 border-slate-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                <SelectItem value="Fundamentals">Fundamentals</SelectItem>
                <SelectItem value="Components">Components</SelectItem>
                <SelectItem value="Data">Data</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="Database">Database</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => (
            <Link key={topic.id} href={`/topics/${topic.slug}`}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border-slate-200 hover:border-blue-300 group">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-blue-600 text-white text-lg font-bold rounded-lg h-12 w-12 flex items-center justify-center shadow-md group-hover:bg-blue-700 transition-colors">
                      {topic.number}
                    </div>
                    <div className="flex gap-2">
                      <Badge className={difficultyColors[topic.difficulty]}>
                        {topic.difficulty}
                      </Badge>
                      <Badge variant="secondary" className={categoryColors[topic.category]}>
                        {topic.category}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {topic.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 line-clamp-3">
                    {topic.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 text-lg">No topics found matching your criteria.</div>
          </div>
        )}
      </div>
    </div>
  );
}