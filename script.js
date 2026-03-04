document.getElementsByTagName("h1")[0].style.fontSize = "6vw";
const data = {
  human: {
    en: { text: "Hello World", phone: "/həˈloʊ wɜːrld/", msg: "Welcome to the digital realm.", voice: "en-US" },
    zh: { text: "你好，世界", phone: "/Nǐ hǎo shì jiè/", msg: "願你的代碼如詩般優雅。", voice: "zh-TW" },
    jp: { text: "こんにちは世界", phone: "/Kon'nichiwa sekai/", msg: "新しい冒険が始まります。", voice: "ja-JP" },
    fr: { text: "Bonjour le monde", phone: "/bɔ̃ʒuʁ lə mɔ̃d/", msg: "La vie est belle.", voice: "fr-FR" },
    it: { text: "Ciao Mondo", phone: "/tʃaːo mondo/", msg: "La dolce vita digitale.", voice: "it-IT" }
  },
  tech: {
    python: `print("Hello World")\n# Simple is better than complex.`,
    js: `console.log("Hello World");\n// Keep it simple, keep it sweet.`,
    swift: `print("Hello, World!")\n// Designed for safety.`,
    go: `fmt.Println("Hello World")\n// Build fast, reliable software.`
  }
};

let currentTech = 'python';

// 2. 初始化
window.onload = () => {
  updateTime();
  setInterval(updateTime, 1000);
  
  // 設置按鈕的預設激活狀態
  const buttons = document.querySelectorAll('.tab');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // 移除所有 active
      buttons.forEach(b => b.classList.remove('active'));
      // 加入當前 active
      e.target.classList.add('active');
    });
  });
};

// 3. 更新顯示內容
function updateContent() {
  const lang = document.getElementById('langSelect').value;
  const item = data.human[lang];
  
  // 加上淡入淡出動畫
  const title = document.getElementById('greetingText');
  title.style.opacity = 0;
  
  setTimeout(() => {
    title.innerText = item.text;
    document.getElementById('subText').innerText = item.phone;
    document.getElementById('contextMsg').innerText = item.msg;
    title.style.opacity = 1;
  }, 200);
}

// 4. 切換程式語言 (含打字機效果)
function setTech(techKey) {
  currentTech = techKey;
  const codeEl = document.getElementById('codeDisplay');
  const codeText = data.tech[techKey];
  
  codeEl.innerText = "";
  let i = 0;
  
  function typeWriter() {
    if (i < codeText.length) {
      codeEl.innerText += codeText.charAt(i);
      i++;
      setTimeout(typeWriter, 15); // 打字速度
    }
  }
  typeWriter();
}

// 5. 強大功能：語音朗讀 (TTS)
function speakText() {
  const lang = document.getElementById('langSelect').value;
  const text = data.human[lang].text;
  const voiceLang = data.human[lang].voice;
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voiceLang;
  utterance.rate = 0.9; // 稍微放慢語速，感覺更溫柔
  utterance.pitch = 1.1; 
  
  window.speechSynthesis.speak(utterance);
}

// 6. 強大功能：複製代碼
function copyCode() {
  const code = data.tech[currentTech];
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById('copyBtn');
    const originalText = btn.innerText;
    btn.innerText = "Copied!";
    setTimeout(() => {
      btn.innerText = originalText;
    }, 2000);
  });
}

// 7. 溫馨功能：時間顯示
function updateTime() {
  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('timeDisplay').innerText = timeString;
}
