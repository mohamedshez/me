// Controlled, public-only upstream fixture for repeatable server timing; never used by the app.
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = String(input instanceof Request ? input.url : input);
  if (url.startsWith('https://api.github.com/users/mohamedshez/repos?')) {
    await new Promise(resolve => setTimeout(resolve, 250));
    return new Response('[]', { headers: { 'content-type': 'application/json' } });
  }
  if (url.startsWith('https://avatars.githubusercontent.com/')) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return new Response(null, { headers: { 'content-type': 'image/png', etag: 'benchmark' } });
  }
  return originalFetch(input, init);
};
