/** Talks to the FastAPI backend. */
const HISTORY_LIMIT = 19;
export async function requestReply(messages) {
  const history = messages
    .filter((m) => !m.failed)
    .map(({ role, content }) => ({ role, content }))
    .slice(-HISTORY_LIMIT);
  const response = await fetch('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: history }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data.response;
}
