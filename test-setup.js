// Simple test script to verify the POC setup
const axios = require('axios');

const API_BASE = 'http://localhost:5000';

async function testAPI() {
  try {
    console.log('Testing API endpoints...');
    
    // Test users endpoint
    const usersResponse = await axios.get(`${API_BASE}/users`);
    console.log('✓ Users endpoint working:', usersResponse.data.length, 'users found');
    
    // Test event creation
    const eventData = {
      type: 'like',
      sourceUserId: '2',
      targetUserId: '1',
      data: { postId: 'test-post-123' }
    };
    
    await axios.post(`${API_BASE}/events`, eventData);
    console.log('✓ Event creation working');
    
    // Wait a moment for processing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Test notifications
    const notificationsResponse = await axios.get(`${API_BASE}/notifications/1`);
    console.log('✓ Notifications endpoint working:', notificationsResponse.data.length, 'notifications found');
    
    console.log('\n🎉 All tests passed! POC is ready.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('Make sure the backend server is running on port 5000');
  }
}

// Run tests if backend is available
testAPI();