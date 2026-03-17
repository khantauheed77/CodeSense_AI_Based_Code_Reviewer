// Simple test to check if server is working
const testServer = async () => {
  try {
    // Test server health
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'test123'
      })
    });
    
    const data = await response.json();
    console.log('Server test result:', data);
  } catch (error) {
    console.error('Server test failed:', error.message);
  }
};

// Run test if server is running
testServer();