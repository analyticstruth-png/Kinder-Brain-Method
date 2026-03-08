import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const location = useLocation();

  useEffect(() => {
    console.log('🔐 [ProtectedRoute] MOUNTED - Starting authorization check');
    console.log('🔐 [ProtectedRoute] Current path:', location.pathname);
    
    const checkAuthorization = () => {
      try {
        console.log('🔐 [ProtectedRoute] Reading localStorage...');
        const freeUserData = localStorage.getItem('freeUser');
        console.log('🔐 [ProtectedRoute] Raw localStorage.freeUser:', freeUserData);
        
        if (!freeUserData) {
          console.log('❌ [ProtectedRoute] No freeUser data found in localStorage');
          setIsAuthorized(false);
          return;
        }

        const parsedData = JSON.parse(freeUserData);
        console.log('🔐 [ProtectedRoute] Parsed data:', parsedData);
        
        // Multiple authorization checks
        const checks = {
          hasIsFreeUser: parsedData.isFreeUser === true,
          hasEmail: !!parsedData.email,
          hasAccessDate: !!parsedData.accessDate,
          hasAnyData: Object.keys(parsedData).length > 0
        };
        
        console.log('🔐 [ProtectedRoute] Authorization checks:', checks);
        
        // Grant access if ANY of these conditions are true
        const hasAccess = checks.hasIsFreeUser || checks.hasEmail || checks.hasAccessDate || checks.hasAnyData;
        
        console.log('🔐 [ProtectedRoute] Final access decision:', hasAccess);
        setIsAuthorized(hasAccess);
        
      } catch (error) {
        console.error('❌ [ProtectedRoute] Error during authorization check:', error);
        setIsAuthorized(false);
      }
    };

    // Check immediately
    checkAuthorization();
    
    // Also listen for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'freeUser') {
        console.log('🔐 [ProtectedRoute] Storage changed, rechecking...');
        checkAuthorization();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [location]);

  // Show detailed loading state
  if (isAuthorized === null) {
    console.log('🔄 [ProtectedRoute] Still checking authorization...');
    return (
      <div style={{ 
        padding: '50px', 
        textAlign: 'center',
        fontFamily: 'Comic Sans MS, cursive, sans-serif'
      }}>
        <h2>🔍 Checking Your Access...</h2>
        <p>Verifying free games access</p>
        <div style={{ marginTop: '20px' }}>
          <button onClick={() => {
            console.log('🔄 Manual refresh clicked');
            window.location.reload();
          }}>
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  console.log('🎯 [ProtectedRoute] RENDER - Authorization:', isAuthorized);
  
  if (!isAuthorized) {
    console.log('❌ [ProtectedRoute] ACCESS DENIED - Redirecting to home');
    console.log('❌ [ProtectedRoute] Current localStorage:', localStorage.getItem('freeUser'));
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  console.log('✅ [ProtectedRoute] ACCESS GRANTED - Rendering children');
  return <>{children}</>;
};

export default ProtectedRoute;
