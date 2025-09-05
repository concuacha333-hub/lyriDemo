const chatBox = document.getElementById('chat-box');
const input = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = 'msg ' + sender;
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (text) {
    addMessage(text, 'user');
    setTimeout(() => {
      if (text.toLowerCase() === 'lunarion') {
        addMessage('🔮 Mật mã LunaRion đã được kích hoạt!', 'lyri');
      } else {
        addMessage('Lyri: Tớ đã nhận được rồi 💙', 'lyri');
      }
    }, 500);
    input.value = '';
  }
});
