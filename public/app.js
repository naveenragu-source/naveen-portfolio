const launch = document.getElementById('chat-launch');
const panel = document.getElementById('chat-panel');
const close = document.getElementById('chat-close');
const form = document.getElementById('chat-form');
const input = document.getElementById('chat-input');
const messagesEl = document.getElementById('chat-messages');
const history = [];
document.getElementById('year').textContent = new Date().getFullYear();

function toggleChat(open) {
  panel.classList.toggle('open', open);
  panel.setAttribute('aria-hidden', String(!open));
  if (open) setTimeout(() => input.focus(), 180);
}
launch.addEventListener('click', () => toggleChat(!panel.classList.contains('open')));
close.addEventListener('click', () => toggleChat(false));

document.querySelectorAll('.quick-prompts button').forEach((button) => {
  button.addEventListener('click', () => sendMessage(button.textContent));
});
function addMessage(text, role) {
  const bubble = document.createElement('div');
  bubble.className = `message ${role === 'user' ? 'user-message' : 'bot-message'}`;
  bubble.textContent = text;
  messagesEl.appendChild(bubble);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return bubble;
}
async function sendMessage(text) {
  const content = String(text || '').trim();
  if (!content) return;
  document.querySelector('.quick-prompts')?.remove();
  addMessage(content, 'user');
  history.push({ role: 'user', content });
  input.value = '';
  input.disabled = true;
  const typing = document.createElement('div');
  typing.className = 'typing';
  typing.textContent = 'Thinking';
  messagesEl.appendChild(typing);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  try {
    const response = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-12) })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to reach the assistant.');
    typing.remove();
    addMessage(data.reply, 'assistant');
    history.push({ role: 'assistant', content: data.reply });
  } catch (error) {
    typing.remove();
    addMessage(error.message || 'Something went wrong. Please try again.', 'assistant');
  } finally {
    input.disabled = false;
    input.focus();
  }
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(input.value);
});
