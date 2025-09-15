"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Code, Play, Route } from 'lucide-react';

export function DynamicRouting() {
  const [userId, setUserId] = useState('123');
  const [productId, setProductId] = useState('laptop');
  const [searchParams, setSearchParams] = useState('category=electronics&sort=price');

  const codeExamples = {
    dynamicSegment: `// File: app/users/[id]/page.tsx
interface UserPageProps {
  params: {
    id: string;
  };
}

export default function UserPage({ params }: UserPageProps) {
  return (
    <div>
      <h1>User ID: {params.id}</h1>
    </div>
  );
}

// Routes:
// /users/123 → params.id = "123"
// /users/john → params.id = "john"`,

    multipleParams: `// File: app/products/[category]/[id]/page.tsx
interface ProductPageProps {
  params: {
    category: string;
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div>
      <h1>Category: {params.category}</h1>
      <h2>Product ID: {params.id}</h2>
    </div>
  );
}

// Routes:
// /products/electronics/laptop → category="electronics", id="laptop"
// /products/clothing/shirt → category="clothing", id="shirt"`,

    catchAll: `// File: app/docs/[...slug]/page.tsx
interface DocsPageProps {
  params: {
    slug: string[];
  };
}

export default function DocsPage({ params }: DocsPageProps) {
  return (
    <div>
      <h1>Doc Path: {params.slug.join('/')}</h1>
    </div>
  );
}

// Routes:
// /docs/api → params.slug = ["api"]
// /docs/api/users → params.slug = ["api", "users"]
// /docs/api/users/create → params.slug = ["api", "users", "create"]`,

    searchParams: `// File: app/products/page.tsx
interface ProductsPageProps {
  searchParams: {
    category?: string;
    sort?: string;
    page?: string;
  };
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div>
      <h1>Products</h1>
      <p>Category: {searchParams.category || 'all'}</p>
      <p>Sort: {searchParams.sort || 'default'}</p>
      <p>Page: {searchParams.page || '1'}</p>
    </div>
  );
}

// URL: /products?category=electronics&sort=price&page=2`
  };

  return (
    <div className="space-y-8">
      {/* Overview */}
      

      {/* Interactive Examples */}
      <Tabs defaultValue="single-param" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="single-param">Single Param</TabsTrigger>
          <TabsTrigger value="multiple-params">Multiple Params</TabsTrigger>
          <TabsTrigger value="catch-all">Catch-all</TabsTrigger>
          <TabsTrigger value="search-params">Search Params</TabsTrigger>
        </TabsList>

        <TabsContent value="single-param">
          <Card>
            <CardHeader>
              <CardTitle>Single Dynamic Parameter</CardTitle>
              <CardDescription>
                Routes with a single dynamic segment like [id] or [slug]
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Code Example:</h4>
                  <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{codeExamples.dynamicSegment}</code>
                  </pre>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Interactive Demo:</h4>
                  <div className="bg-white p-4 border rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        User ID:
                      </label>
                      <Input
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        placeholder="Enter user ID"
                      />
                    </div>
                    <div className="bg-slate-50 p-3 rounded">
                      <strong>Route:</strong> <code>/users/{userId}</code>
                      <br />
                      <strong>Params:</strong> <code>{`{ id: "${userId}" }`}</code>
                    </div>
                    <Badge variant="secondary" className="w-fit">
                      File: app/users/[id]/page.tsx
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="multiple-params">
          <Card>
            <CardHeader>
              <CardTitle>Multiple Dynamic Parameters</CardTitle>
              <CardDescription>
                Nested dynamic routes with multiple parameters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Code Example:</h4>
                  <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{codeExamples.multipleParams}</code>
                  </pre>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Interactive Demo:</h4>
                  <div className="bg-white p-4 border rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Category:
                      </label>
                      <Input
                        value="electronics"
                        readOnly
                        className="bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Product ID:
                      </label>
                      <Input
                        value={productId}
                        onChange={(e) => setProductId(e.target.value)}
                        placeholder="Enter product ID"
                      />
                    </div>
                    <div className="bg-slate-50 p-3 rounded">
                      <strong>Route:</strong> <code>/products/electronics/{productId}</code>
                      <br />
                      <strong>Params:</strong> <code>{`{ category: "electronics", id: "${productId}" }`}</code>
                    </div>
                    <Badge variant="secondary" className="w-fit">
                      File: app/products/[category]/[id]/page.tsx
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="catch-all">
          <Card>
            <CardHeader>
              <CardTitle>Catch-all Routes</CardTitle>
              <CardDescription>
                Handle multiple path segments with [...slug] pattern
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Code Example:</h4>
                  <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{codeExamples.catchAll}</code>
                  </pre>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Route Examples:</h4>
                  <div className="bg-white p-4 border rounded-lg space-y-3">
                    {[
                      { path: '/docs/api', slug: ['api'] },
                      { path: '/docs/api/users', slug: ['api', 'users'] },
                      { path: '/docs/api/users/create', slug: ['api', 'users', 'create'] }
                    ].map((example, i) => (
                      <div key={i} className="bg-slate-50 p-3 rounded">
                        <strong>Route:</strong> <code>{example.path}</code>
                        <br />
                        <strong>Slug:</strong> <code>{JSON.stringify(example.slug)}</code>
                      </div>
                    ))}
                    <Badge variant="secondary" className="w-fit">
                      File: app/docs/[...slug]/page.tsx
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="search-params">
          <Card>
            <CardHeader>
              <CardTitle>Search Parameters</CardTitle>
              <CardDescription>
                Working with URL query parameters and search params
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Code Example:</h4>
                  <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{codeExamples.searchParams}</code>
                  </pre>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Interactive Demo:</h4>
                  <div className="bg-white p-4 border rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Search Parameters:
                      </label>
                      <Input
                        value={searchParams}
                        onChange={(e) => setSearchParams(e.target.value)}
                        placeholder="key=value&key2=value2"
                      />
                    </div>
                    <div className="bg-slate-50 p-3 rounded">
                      <strong>URL:</strong> <code>/products?{searchParams}</code>
                      <br />
                      <strong>Parsed:</strong>
                      <div className="mt-2">
                        {searchParams.split('&').map((param, i) => {
                          const [key, value] = param.split('=');
                          return (
                            <div key={i} className="text-sm">
                              <code>{key}: "{value}"</code>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <Badge variant="secondary" className="w-fit">
                      File: app/products/page.tsx
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* File Structure Guide */}
      <Card>
        <CardHeader>
          <CardTitle>File Structure Examples</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Basic Structure:</h4>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm">
{`app/
├── page.tsx                    # /
├── users/
│   └── [id]/
│       └── page.tsx           # /users/[id]
├── products/
│   ├── page.tsx               # /products
│   └── [category]/
│       └── [id]/
│           └── page.tsx       # /products/[category]/[id]
└── docs/
    └── [...slug]/
        └── page.tsx           # /docs/[...slug]`}
              </pre>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Advanced Patterns:</h4>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm">
{`app/
├── shop/
│   ├── page.tsx               # /shop
│   ├── [category]/
│   │   ├── page.tsx           # /shop/[category]
│   │   └── [product]/
│   │       ├── page.tsx       # /shop/[category]/[product]
│   │       └── reviews/
│   │           └── page.tsx   # /shop/[category]/[product]/reviews
└── blog/
    ├── page.tsx               # /blog
    ├── [slug]/
    │   └── page.tsx           # /blog/[slug]
    └── archive/
        └── [[...date]]/
            └── page.tsx       # /blog/archive or /blog/archive/[...date]`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      
    </div>
  );
}