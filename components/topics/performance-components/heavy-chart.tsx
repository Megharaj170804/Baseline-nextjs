"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function HeavyChart() {
  // Simulate expensive computation
  const chartData = useMemo(() => {
    console.log('Heavy Chart: Computing expensive chart data...');
    const data = [];
    for (let i = 0; i < 100; i++) {
      data.push({
        x: i,
        y: Math.sin(i / 10) * 50 + Math.random() * 20,
        category: i % 3 === 0 ? 'A' : i % 3 === 1 ? 'B' : 'C'
      });
    }
    return data;
  }, []);

  const stats = useMemo(() => ({
    total: chartData.length,
    average: chartData.reduce((sum, point) => sum + point.y, 0) / chartData.length,
    max: Math.max(...chartData.map(point => point.y)),
    min: Math.min(...chartData.map(point => point.y))
  }), [chartData]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Heavy Chart Component</CardTitle>
        <CardDescription>
          This component simulates expensive computations and only loads when imported dynamically
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Badge variant="secondary">Bundle Size: ~15KB</Badge>
            <Badge variant="secondary">Load Time: ~500ms</Badge>
            <Badge variant="secondary">Computed: {chartData.length} points</Badge>
          </div>
          
          {/* Simulated Chart */}
          <div className="h-48 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 relative overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 400 150">
              <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              
              {/* Chart Line */}
              <polyline
                fill="none"
                stroke="url(#chartGradient)"
                strokeWidth="2"
                points={chartData
                  .map((point, i) => `${(i / chartData.length) * 380 + 10},${75 + point.y}`)
                  .join(' ')
                }
              />
              
              {/* Data Points */}
              {chartData
                .filter((_, i) => i % 10 === 0) // Show every 10th point
                .map((point, i) => (
                <circle
                  key={i * 10}
                  cx={(i * 10 / chartData.length) * 380 + 10}
                  cy={75 + point.y}
                  r="3"
                  fill={point.category === 'A' ? '#3b82f6' : point.category === 'B' ? '#8b5cf6' : '#06b6d4'}
                />
              ))}
            </svg>
            
            <div className="absolute top-2 right-2">
              <Badge variant="outline">Dynamic Import</Badge>
            </div>
          </div>
          
          {/* Chart Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-slate-600">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.average.toFixed(1)}</div>
              <div className="text-sm text-slate-600">Average</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.max.toFixed(1)}</div>
              <div className="text-sm text-slate-600">Maximum</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.min.toFixed(1)}</div>
              <div className="text-sm text-slate-600">Minimum</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}