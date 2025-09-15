
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Plus, Edit, Trash2 } from 'lucide-react';

interface User {
  _id: string;
  name: string;
  email: string;
  age: number;
  createdAt: string;
}

export function MongoDBIntegration() {
  const [users, setUsers] = useState<User[]>([
    {
      _id: '507f1f77bcf86cd799439011',
      name: 'Megharaj dandgavhal',
      email: 'megharaj@example.com',
      age: 21,
      createdAt: new Date().toISOString()
    },
    {
      _id: '507f1f77bcf86cd799439012',
      name: 'Soham Kale',
      email: 'soham@example.com',
      age: 22,
      createdAt: new Date().toISOString()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  const simulateApiCall = (duration: number) => {
    return new Promise(resolve => setTimeout(resolve, duration));
  };

  const handleCreate = async () => {
    if (!formData.name || !formData.email || !formData.age) return;
    setLoading(true);
    await simulateApiCall(800);
    const newUser: User = {
      _id: Math.random().toString(36).substring(7),
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age),
      createdAt: new Date().toISOString()
    };
    setUsers([...users, newUser]);
    setFormData({ name: '', email: '', age: '' });
    setLoading(false);
  };

  const handleUpdate = async (id: string) => {
    if (!formData.name || !formData.email || !formData.age) return;
    setLoading(true);
    await simulateApiCall(600);
    setUsers(users.map(user => 
      user._id === id 
        ? { ...user, name: formData.name, email: formData.email, age: parseInt(formData.age) }
        : user
    ));
    setEditingId(null);
    setFormData({ name: '', email: '', age: '' });
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    await simulateApiCall(400);
    setUsers(users.filter(user => user._id !== id));
    setLoading(false);
  };

  const startEdit = (user: User) => {
    setEditingId(user._id);
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age.toString()
    });
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Interactive MongoDB Operations Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">
                {editingId ? 'Update User' : 'Create User'}
              </h4>
              <div className="space-y-3">
                <Input
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <Input
                  placeholder="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <Input
                  placeholder="Age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                />
                <div className="flex gap-2">
                  <Button 
                    onClick={editingId ? () => handleUpdate(editingId) : handleCreate}
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : editingId ? (
                      <Edit className="h-4 w-4 mr-2" />
                    ) : (
                      <Plus className="h-4 w-4 mr-2" />
                    )}
                    {editingId ? 'Update' : 'Create'}
                  </Button>
                  {editingId && (
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({ name: '', email: '', age: '' });
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Users ({users.length})</h4>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {users.map((user) => (
                  <Card key={user._id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-slate-600">{user.email}</div>
                        <div className="text-xs text-slate-500">Age: {user.age}</div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => startEdit(user)}
                          disabled={loading}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(user._id)}
                          disabled={loading}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{users.length}</div>
                <div className="text-sm text-slate-600">Total Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {users.filter(u => u.age < 30).length}
                </div>
                <div className="text-sm text-slate-600">Under 30</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {Math.round(users.reduce((sum, u) => sum + u.age, 0) / users.length || 0)}
                </div>
                <div className="text-sm text-slate-600">Avg Age</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {editingId ? '1' : '0'}
                </div>
                <div className="text-sm text-slate-600">Editing</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
         