import React, { useState } from 'react';

const StripeFlowTest: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    console.log(message);
  };

  const testStripeFlow = async () => {
    setLoading(true);
    setLogs([]);
    
    try {
      addLog('🚀 Starting Stripe flow test...');
      addLog('1. Making request to /api/subscriptions/guest-checkout');
      
      const response = await fetch('/api/subscriptions/guest-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: 'parent' }),
      });

      addLog(`2. Response status: ${response.status}`);
      addLog(`3. Response ok: ${response.ok}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        addLog(`❌ HTTP Error: ${response.status} - ${errorText}`);
        return;
      }

      const session = await response.json();
      addLog('4. Session data received:');
      addLog(`   - Has ID: ${!!session.id}`);
      addLog(`   - Has URL: ${!!session.url}`);
      addLog(`   - Full response: ${JSON.stringify(session, null, 2)}`);
      
      if (session.id) {
        addLog('✅ SUCCESS: Stripe session created!');
        addLog(`   Session ID: ${session.id}`);
        addLog('   Ready to redirect to Stripe checkout...');
      } else if (session.message) {
        addLog(`ℹ️ INFO: ${session.message}`);
      } else {
        addLog('❌ UNEXPECTED: No session ID or message received');
      }
    } catch (error: any) {
      addLog(`❌ NETWORK ERROR: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 border-2 border-purple-500 rounded-lg bg-purple-50 max-w-4xl mx-auto">
      <h3 className="text-xl font-bold text-purple-700 mb-4">Stripe Flow Test</h3>
      <button
        onClick={testStripeFlow}
        disabled={loading}
        className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded disabled:opacity-50 mb-4"
      >
        {loading ? 'Testing...' : 'Run Stripe Flow Test'}
      </button>
      
      <div className="bg-black text-green-400 p-4 rounded font-mono text-sm max-h-64 overflow-y-auto">
        {logs.length === 0 ? (
          <div className="text-gray-500">Logs will appear here...</div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="mb-1">{log}</div>
          ))
        )}
      </div>
      
      <div className="mt-4 text-sm text-purple-600">
        <p>This tests the complete Stripe flow from frontend to backend.</p>
        <p>Check both this log and browser console for details.</p>
      </div>
    </div>
  );
};

export default StripeFlowTest;


