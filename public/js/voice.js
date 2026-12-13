/** Speech to text, shown only in supported browsers. */
import { $ } from './dom.js';
export function setupVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return;
  const recognition = new Recognition(),
    button = $('mic');
  button.style.display = 'block';
  button.onclick = () => {
    try {
      recognition.start();
      button.classList.add('on');
    } catch {
      recognition.stop();
    }
  };
  recognition.onresult = (event) => {
    $('input').value += event.results[0][0].transcript;
  };
  recognition.onend = () => button.classList.remove('on');
}
