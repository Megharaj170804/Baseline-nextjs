"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Play, Code, Globe } from 'lucide-react';

export function APIRoutes() {
  const [testEndpoint, setTestEndpoint] = useState('/api/users');
  const [testMethod, setTestMethod] = useState('GET');
  const [testBody, setTestBody] = useState('{}');
  const [testResponse, setTestResponse] = useState<any>(null);
  const [testLoading, setTestLoading] = useState(false);

  const handleTestAPI = async () => {
    setTestLoading(true);
    setTestResponse(null);

    try {
      const options: RequestInit = {
        method: testMethod,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (testMethod !== 'GET' && testBody.trim()) {
        options.body = testBody;
      }

      // Since we're in a demo, we'll simulate API responses
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock responses based on endpoint
      let mockResponse;
      if (testEndpoint === '/api/users') {
        mockResponse = {
          success: true,
          data: [
            { id: 1, name: 'John Doe', email: 'john@example.com' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
          ],
        };
      } else if (testEndpoint === '/api/posts') {
        mockResponse = {
          success: true,
          data: [
            { id: 1, title: 'Hello World', content: 'First post!' },
            { id: 2, title: 'API Routes', content: 'Learning Next.js API routes' },
          ],
        };
      } else {
        mockResponse = {
          success: false,
          error: 'Endpoint not found',
          status: 404,
        };
      }

      setTestResponse(mockResponse);
    } catch (error) {
      setTestResponse({
        success: false,
        error: 'Network error',
        details: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setTestLoading(false);
    }
  };

  const codeExamples = {
    basicApiRoute: `// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Fetch users from database
    const users = await db.user.findMany();
    
    return NextResponse.json({
      success: true,
      data: users
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    if (!body.name || !body.email) {
      return NextResponse.json(
        { success: false, error: 'Name and email are required' },
        { status: 400 }
      );
    }
    
    // Create user in database
    const user = await db.user.create({
      data: {
        name: body.name,
        email: body.email,
      }
    });
    
    return NextResponse.json({
      success: true,
      data: user
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    );
  }
}`,

    dynamicApiRoute: `// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const userId = parseInt(params.id);
    
    if (isNaN(userId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid user ID' },
        { status: 400 }
      );
    }
    
    const user = await db.user.findUnique({
      where: { id: userId },
      include: {
        posts: true,
        profile: true,
      }
    });
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: user
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const userId = parseInt(params.id);
    const body = await request.json();
    
    const user = await db.user.update({
      where: { id: userId },
      data: {
        name: body.name,
        email: body.email,
        // Only update fields that are provided
        ...(body.bio && { profile: { update: { bio: body.bio } } })
      }
    });
    
    return NextResponse.json({
      success: true,
      data: user
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const userId = parseInt(params.id);
    
    await db.user.delete({
      where: { id: userId }
    });
    
    return NextResponse.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}`,

    middleware: `// app/api/protected/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';

async function authenticateRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }
  
  try {
    const token = authHeader.substring(7);
    const payload = verify(token, process.env.JWT_SECRET!) as any;
    return payload;
  } catch (error) {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const user = await authenticateRequest(request);
  
  if (!user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  // Fetch user-specific data
  const userData = await db.user.findUnique({
    where: { id: user.id },
    include: { posts: true }
  });
  
  return NextResponse.json({
    success: true,
    data: userData
  });
}`,

    errorHandling: `// app/api/posts/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const CreatePostSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  tags: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = CreatePostSchema.parse(body);
    
    // Check authentication
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Create post
    const post = await db.post.create({
      data: {
        title: validatedData.title,
        content: validatedData.content,
        tags: validatedData.tags || [],
        authorId: 1, // Get from auth token
      }
    });
    
    return NextResponse.json({
      success: true,
      data: post
    }, { status: 201 });
    
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: error.errors
        },
        { status: 400 }
      );
    }
    
    // Handle Prisma/Database errors
    if (error.code === 'P2002') {
      return NextResponse.json(
        { success: false, error: 'Duplicate entry' },
        { status: 409 }
      );
    }
    
    // Generic error handler
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}`,

    fileUpload: `// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid file type' },
        { status: 400 }
      );
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: 'File too large' },
        { status: 400 }
      );
    }
    
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Generate unique filename
    const fileName = \`\${Date.now()}-\${file.name}\`;
    const filePath = path.join(process.cwd(), 'public/uploads', fileName);
    
    await writeFile(filePath, buffer);
    
    return NextResponse.json({
      success: true,
      data: {
        filename: fileName,
        url: \`/uploads/\${fileName}\`,
        size: file.size,
        type: file.type,
      }
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, error: 'Upload failed' },
      { status: 500 }
    );
  }
}`
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Interactive API Tester</CardTitle>
        <CardDescription>Test API endpoints</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Endpoint:</label>
            <Select value={testEndpoint} onValueChange={setTestEndpoint}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="/api/users">GET /api/users</SelectItem>
                <SelectItem value="/api/posts">GET /api/posts</SelectItem>
                <SelectItem value="/api/auth/login">POST /api/auth/login</SelectItem>
                <SelectItem value="/api/upload">POST /api/upload</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Method:</label>
            <Select value={testMethod} onValueChange={setTestMethod}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="GET">GET</SelectItem>
                <SelectItem value="POST">POST</SelectItem>
                <SelectItem value="PUT">PUT</SelectItem>
                <SelectItem value="DELETE">DELETE</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {testMethod !== 'GET' && (
            <div>
              <label className="block text-sm font-medium mb-2">Request Body (JSON):</label>
              <Textarea
                value={testBody}
                onChange={(e) => setTestBody(e.target.value)}
                placeholder='{"name": "John", "email": "john@example.com"}'
                rows={3}
              />
            </div>
          )}
          <Button onClick={handleTestAPI} disabled={testLoading} className="w-full">
            {testLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Testing...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Test API
              </>
            )}
          </Button>
          <div>
            <label className="block text-sm font-medium mb-2">Response:</label>
            <div className="bg-slate-900 text-slate-100 p-4 rounded-lg min-h-[100px]">
              {testResponse ? (
                <pre className="text-sm overflow-x-auto">{JSON.stringify(testResponse, null, 2)}</pre>
              ) : (
                <div className="text-slate-400 text-sm">Click "Test API" to see the response...</div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}