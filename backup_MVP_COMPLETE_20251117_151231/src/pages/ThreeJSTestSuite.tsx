import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ThreeJSTestSuite = () => {
  const [testResults, setTestResults] = useState({
    threejs: 'pending',
    reactThreeFiber: 'pending',
    reactThreeDrei: 'pending',
    routing: 'pending'
  });

  const runTests = async () => {
    const results = { ...testResults };
    
    try {
      // Test Three.js
      const three = await import('three');
      if (three) {
        results.threejs = 'passed';
      }
    } catch (error) {
      results.threejs = 'failed';
    }

    try {
      // Test @react-three/fiber
      const r3f = await import('@react-three/fiber');
      if (r3f) {
        results.reactThreeFiber = 'passed';
      }
    } catch (error) {
      results.reactThreeFiber = 'failed';
    }

    try {
      // Test @react-three/drei
      const drei = await import('@react-three/drei');
      if (drei) {
        results.reactThreeDrei = 'passed';
      }
    } catch (error) {
      results.reactThreeDrei = 'failed';
    }

    // Test routing
    results.routing = 'passed'; // If we're seeing this page, routing works

    setTestResults(results);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'text-green-600';
      case 'failed': return 'text-red-600';
      default: return 'text-yellow-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return '✅';
      case 'failed': return '❌';
      default: return '⏳';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-purple-800 mb-6 text-center">
          🧪 3D Character System Test Suite
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Test Results</h2>
            <div className="space-y-3">
              {Object.entries(testResults).map(([test, status]) => (
                <div key={test} className="flex items-center justify-between">
                  <span className="font-medium capitalize">{test.replace(/([A-Z])/g, ' $1').trim()}:</span>
                  <span className={`font-bold ${getStatusColor(status)}`}>
                    {getStatusIcon(status)} {status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
            
            <button
              onClick={runTests}
              className="w-full mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
            >
              Run Tests
            </button>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
            <div className="space-y-2">
              <Link 
                to="/character-demo" 
                className="block w-full bg-purple-500 text-white text-center py-2 px-4 rounded hover:bg-purple-600 transition-colors"
              >
                🎮 3D Character Demo
              </Link>
              <Link 
                to="/simple-test" 
                className="block w-full bg-green-500 text-white text-center py-2 px-4 rounded hover:bg-green-600 transition-colors"
              >
                🧪 Simple 3D Test
              </Link>
              <Link 
                to="/2d-fallback" 
                className="block w-full bg-yellow-500 text-white text-center py-2 px-4 rounded hover:bg-yellow-600 transition-colors"
              >
                🎨 2D Fallback Version
              </Link>
              <Link 
                to="/" 
                className="block w-full bg-gray-500 text-white text-center py-2 px-4 rounded hover:bg-gray-600 transition-colors"
              >
                🏠 Back to Dashboard
              </Link>
            </div>
          </div>
        </div>

        {testResults.threejs === 'failed' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <h3 className="text-red-800 font-semibold mb-2">Three.js Installation Required</h3>
            <p className="text-red-700 mb-2">Three.js dependencies are missing. Run this command in your terminal:</p>
            <code className="bg-red-100 text-red-800 p-2 rounded block">
              npm install three @react-three/fiber @react-three/drei
            </code>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-blue-800 font-semibold mb-2">Next Steps for 3D Games</h3>
          <ul className="text-blue-700 list-disc list-inside space-y-1">
            <li>Create interactive cognitive training mini-games</li>
            <li>Add character animations and expressions</li>
            <li>Implement game mechanics for memory and attention training</li>
            <li>Add bilingual audio instructions</li>
            <li>Create progress tracking for games</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ThreeJSTestSuite;
