document.addEventListener('DOMContentLoaded', () => {
  // Tab switching functionality
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      // Add active class to clicked button and corresponding pane
      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });
  
  // Encode functionality
  const encodeBtn = document.getElementById('encode-btn');
  const encodeInput = document.getElementById('encode-input');
  const encodeResult = document.getElementById('encode-result');
  const copyEncodeBtn = document.getElementById('copy-encode');
  
  encodeBtn.addEventListener('click', async () => {
    const text = encodeInput.value.trim();
    
    if (!text) {
      encodeResult.textContent = 'Please enter text to encode';
      return;
    }
    
    try {
      const response = await fetch('/api/encode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        encodeResult.textContent = data.result;
      } else {
        encodeResult.textContent = data.error || 'Failed to encode text';
      }
    } catch (error) {
      console.error('Error:', error);
      encodeResult.textContent = 'An error occurred. Please try again.';
    }
  });
  
  // Decode functionality
  const decodeBtn = document.getElementById('decode-btn');
  const decodeInput = document.getElementById('decode-input');
  const decodeResult = document.getElementById('decode-result');
  const copyDecodeBtn = document.getElementById('copy-decode');
  
  decodeBtn.addEventListener('click', async () => {
    const text = decodeInput.value.trim();
    
    if (!text) {
      decodeResult.textContent = 'Please enter Base64 to decode';
      return;
    }
    
    try {
      const response = await fetch('/api/decode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        decodeResult.textContent = data.result;
      } else {
        decodeResult.textContent = data.error || 'Failed to decode Base64';
      }
    } catch (error) {
      console.error('Error:', error);
      decodeResult.textContent = 'An error occurred. Please try again.';
    }
  });
  
  // Copy functionality
  copyEncodeBtn.addEventListener('click', () => {
    copyToClipboard(encodeResult.textContent);
  });
  
  copyDecodeBtn.addEventListener('click', () => {
    copyToClipboard(decodeResult.textContent);
  });
  
  function copyToClipboard(text) {
    if (!text) return;
    
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    
    alert('Copied to clipboard!');
  }
});