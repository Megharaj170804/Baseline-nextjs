
"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Code, Image as ImageIcon } from 'lucide-react';

const HeavyChart = dynamic(() => import('./performance-components/heavy-chart'), {
  loading: () => <div className="h-64 bg-slate-100 rounded flex items-center justify-center">
    <Loader2 className="h-6 w-6 animate-spin" />
    <span className="ml-2">Loading Chart...</span>
  </div>,
  ssr: false
});

const LazyImageGallery = dynamic(() => import('./performance-components/lazy-gallery'), {
  loading: () => <div className="h-48 bg-slate-100 rounded flex items-center justify-center">
    <span>Loading Gallery...</span>
  </div>
});

export function PerformanceOptimization() {
  const [showChart, setShowChart] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const simulateLoading = async () => {
    setIsLoading(true);
    setProgress(0);
    // 5 seconds total, 10 steps (0 to 100 by 10)
    const stepCount = 10;
    const stepDuration = 5000 / stepCount; // 500ms per step
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, stepDuration));
      setProgress(i);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Performance Optimization Demos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3">Simulated Loading with Progress</h4>
              <div className="space-y-3">
                <Button onClick={simulateLoading} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    'Start Loading Demo'
                  )}
                </Button>
                {isLoading && (
                  <div>
                    <Progress value={progress} className="w-full" />
                    <p className="text-sm text-slate-600 mt-1">{progress}% Complete</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Dynamic Component Loading</h4>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Button 
                    onClick={() => setShowChart(!showChart)}
                    variant={showChart ? "destructive" : "default"}
                  >
                    <Code className="h-4 w-4 mr-2" />
                    {showChart ? 'Hide Chart' : 'Load Chart (Dynamic Import)'}
                  </Button>
                  <Button 
                    onClick={() => setShowGallery(!showGallery)}
                    variant={showGallery ? "destructive" : "default"}
                  >
                    <ImageIcon className="h-4 w-4 mr-2" />
                    {showGallery ? 'Hide Gallery' : 'Load Image Gallery (Lazy)'}
                  </Button>
                </div>
                {showChart && (
                  <div className="border rounded-lg p-4">
                    <h5 className="font-medium mb-3">Dynamic Chart Component:</h5>
                    <HeavyChart />
                  </div>
                )}
                {showGallery && (
                  <div className="border rounded-lg p-4">
                    <h5 className="font-medium mb-3">Lazy Image Gallery:</h5>
                    <LazyImageGallery />
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
          