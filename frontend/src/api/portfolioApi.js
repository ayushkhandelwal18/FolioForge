export async function generatePortfolio(file) {
  const formData = new FormData();
  formData.append('resume', file);

  let response;
  try {
    response = await fetch('/api/portfolio', {
      method: 'POST',
      body: formData,
    });
  } catch {
    throw new Error('Could not reach the FolioForge server. Make sure the backend is running.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    throw new Error('Received an unexpected response from the server.');
  }

  if (!response.ok) {
    const message = data?.error?.message || 'Failed to generate portfolio from this PDF.';
    const error = new Error(message);
    error.code = data?.error?.code || 'REQUEST_FAILED';
    throw error;
  }

  return data;
}
