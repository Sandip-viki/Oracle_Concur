import React from 'react';

/**
 * Configuration Checker Component
 * 
 * This component helps diagnose configuration issues.
 * Add it temporarily to your app to check if environment variables are loaded correctly.
 * 
 * Usage:
 * import ConfigChecker from './components/ConfigChecker';
 * <ConfigChecker />
 */

const ConfigChecker: React.FC = () => {
  const apiUrl = import.meta.env.VITE_ORACLE_API_URL;
  const username = import.meta.env.VITE_ORACLE_USERNAME;
  const password = import.meta.env.VITE_ORACLE_PASSWORD;

  const checks = [
    {
      name: 'API URL',
      value: apiUrl,
      status: apiUrl ? '✅' : '❌',
      issue: !apiUrl ? 'VITE_ORACLE_API_URL is not set' : null
    },
    {
      name: 'Username',
      value: username,
      status: username && username !== 'your_username' ? '✅' : '❌',
      issue: !username ? 'VITE_ORACLE_USERNAME is not set' : 
             username === 'your_username' ? 'Username is still placeholder value' : null
    },
    {
      name: 'Password',
      value: password ? '***' : '',
      status: password && password !== 'your_password' ? '✅' : '❌',
      issue: !password ? 'VITE_ORACLE_PASSWORD is not set' : 
             password === 'your_password' ? 'Password is still placeholder value' : null
    }
  ];

  const allGood = checks.every(check => check.status === '✅');

  return (
    <div style={{
      padding: '20px',
      margin: '20px',
      border: `2px solid ${allGood ? '#4CAF50' : '#f44336'}`,
      borderRadius: '8px',
      backgroundColor: allGood ? '#e8f5e9' : '#ffebee',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ margin: '0 0 15px 0' }}>
        {allGood ? '✅ Configuration Check: PASSED' : '❌ Configuration Check: FAILED'}
      </h3>
      
      {checks.map((check, index) => (
        <div key={index} style={{ marginBottom: '10px' }}>
          <div style={{ fontWeight: 'bold' }}>
            {check.status} {check.name}: {check.value || '(not set)'}
          </div>
          {check.issue && (
            <div style={{ color: '#d32f2f', marginLeft: '25px', fontSize: '14px' }}>
              ⚠️ {check.issue}
            </div>
          )}
        </div>
      ))}

      {!allGood && (
        <div style={{ 
          marginTop: '15px', 
          padding: '10px', 
          backgroundColor: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '4px'
        }}>
          <strong>Action Required:</strong>
          <ol style={{ margin: '10px 0 0 0', paddingLeft: '20px' }}>
            <li>Open the <code>.env</code> file in the project root</li>
            <li>Update the placeholder values with your actual Oracle credentials</li>
            <li>Save the file</li>
            <li>Restart the development server (Ctrl+C, then npm run dev)</li>
            <li>Refresh this page</li>
          </ol>
        </div>
      )}

      {allGood && (
        <div style={{ 
          marginTop: '15px', 
          padding: '10px', 
          backgroundColor: '#d4edda',
          border: '1px solid #28a745',
          borderRadius: '4px'
        }}>
          <strong>✅ Configuration looks good!</strong>
          <p style={{ margin: '5px 0 0 0' }}>
            If you're still seeing errors, check the browser console (F12) for detailed error messages.
          </p>
        </div>
      )}
    </div>
  );
};

export default ConfigChecker;
