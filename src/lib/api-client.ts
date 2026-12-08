export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  const baseUrl = process.env.ICE_FLOWERS_BACKEND_URL || 'http://localhost:8000';
  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `API request failed: ${response.status}`);
  }
  
  return response.json();
};

export const streamApi = async (endpoint: string, body: any, onChunk: (chunk: string) => void) => {
    const baseUrl = process.env.ICE_FLOWERS_BACKEND_URL || 'http://localhost:8000';
    const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    if (!response.body) throw new Error('No response body');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        onChunk(decoder.decode(value, { stream: true }));
    }
};
