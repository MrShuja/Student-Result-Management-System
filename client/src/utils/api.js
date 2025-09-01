// Utility function for making authenticated API calls
export const authFetch = async (url, options = {}) => {
  // Get user data from local storage
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const token = user.token

  // Set up headers
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  // Add authorization header if token exists
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  // Log the request details
  console.log('Making API request:', {
    url: `http://localhost:5000${url}`,
    method: options.method || 'GET',
    headers,
    body: options.body
  });

  // Make the request
  try {
    console.log('Sending request to:', `http://localhost:5000${url}`);
    const response = await fetch(`http://localhost:5000${url}`, {
      ...options,
      headers,
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', [...response.headers.entries()]);

    // Check for unauthorized response
    if (response.status === 401) {
      console.error('Unauthorized access');
      localStorage.removeItem('user');
      window.location.reload();
      throw new Error('Unauthorized');
    }

    const data = await response.json();
    console.log('Response data:', data);

    if (!response.ok) {
      console.error('API Error:', data);
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
}

// Specific API methods
export const api = {
  get: (url) => authFetch(url),
  post: (url, data) => authFetch(url, { method: 'POST', body: JSON.stringify(data) }),
  put: (url, data) => authFetch(url, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (url) => authFetch(url, { method: 'DELETE' }),
}