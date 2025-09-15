
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Loader2, RefreshCw, User } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export function ClientComponents() {
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data.slice(0, 5)); // Limit to 5 users for demo
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async (userId: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();
      setPosts(data.slice(0, 3)); // Limit to 3 posts for demo
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add the missing errorHandlingExample string
  const errorHandlingExample = `"use client";

import { useState, useEffect } from 'react';

interface ApiError {
  message: string;
  status?: number;
}

export function DataComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/data');
      if (!response.ok) {
        throw new Error('HTTP error! status: ' + response.status);
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Unknown error',
        status: err.status || 500
      });
    } finally {
      setLoading(false);
    }
  };

  const retry = () => {
    fetchData();
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay error={error} onRetry={retry} />;

  return <DataDisplay data={data} />;
}`;

  return (
    <div className="space-y-8">
      <Tabs defaultValue="live-demo" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="live-demo">Live Demo</TabsTrigger>
          <TabsTrigger value="error-handling">Error Handling</TabsTrigger>
        </TabsList>

        <TabsContent value="live-demo">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Data Fetching Demo</CardTitle>
              <CardDescription>
                Click to fetch data from a public API and see client-side rendering in action
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex gap-3">
                  <Button onClick={fetchUsers} disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Fetch Users
                      </>
                    )}
                  </Button>
                  <Badge variant="secondary">
                    Users loaded: {users.length}
                  </Badge>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-medium text-red-800 mb-2">Error:</h4>
                    <p className="text-red-600">{error}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-3">Users:</h4>
                    <div className="space-y-2">
                      {users.map((user) => (
                        <Card
                          key={user.id}
                          className={`p-3 cursor-pointer transition-colors ${
                            selectedUser?.id === user.id ? 'bg-blue-50 border-blue-300' : ''
                          }`}
                          onClick={() => {
                            setSelectedUser(user);
                            fetchPosts(user.id);
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <div className="text-sm text-slate-600">{user.email}</div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Posts:</h4>
                    {selectedUser ? (
                      <div className="space-y-2">
                        <Badge variant="outline" className="mb-2">
                          Posts by {selectedUser.name}
                        </Badge>
                        {posts.map((post) => (
                          <Card key={post.id} className="p-3">
                            <div className="font-medium text-sm">{post.title}</div>
                            <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                              {post.body}
                            </div>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-slate-500 text-sm">
                        Click on a user to see their posts
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Component State:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <strong>Loading:</strong> {loading ? '✅' : '❌'}
                    </div>
                    <div>
                      <strong>Error:</strong> {error ? '❌' : '✅'}
                    </div>
                    <div>
                      <strong>Users:</strong> {users.length}
                    </div>
                    <div>
                      <strong>Posts:</strong> {posts.length}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="error-handling">
          <Card>
            <CardHeader>
              <CardTitle>Error Handling & Loading States</CardTitle>
              <CardDescription>
                Robust error handling and user experience patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                <code>{errorHandlingExample}</code>
              </pre>

              <div className="mt-6">
                <h4 className="font-semibold mb-3">Error Handling Best Practices:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium text-green-700 mb-2">✅ Do:</h5>
                    <ul className="space-y-1 text-sm">
                      <li>• Show loading indicators</li>
                      <li>• Display meaningful error messages</li>
                      <li>• Provide retry functionality</li>
                      <li>• Handle network failures gracefully</li>
                      <li>• Clear previous errors on retry</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-red-700 mb-2">❌ Don't:</h5>
                    <ul className="space-y-1 text-sm">
                      <li>• Ignore errors silently</li>
                      <li>• Show technical error messages to users</li>
                      <li>• Block UI indefinitely</li>
                      <li>• Forget to handle HTTP errors</li>
                      <li>• Leave stale error states</li>
                    </ul>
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