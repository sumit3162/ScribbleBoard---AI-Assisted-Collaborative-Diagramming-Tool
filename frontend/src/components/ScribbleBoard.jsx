// In the handleAICleanup function, replace with this:
const handleAICleanup = async () => {
  if (!isConnected) {
    alert('Not connected to server!');
    return;
  }

  try {
    console.log('🧹 Calling AI cleanup for room:', roomId);
    
    const response = await fetch('http://localhost:8000/api/cleanup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        room_id: roomId  // Make sure this matches the backend expectation
      })
    });
    
    const result = await response.json();
    console.log('AI cleanup result:', result);
    
    if (result.status === 'success') {
      console.log('✅ AI cleanup completed!');
    } else {
      console.error('❌ AI cleanup failed:', result.message);
      alert('AI cleanup failed: ' + result.message);
    }
  } catch (error) {
    console.error('💥 Failed to call AI cleanup:', error);
    alert('Failed to call AI cleanup. Check console for details.');
  }
};