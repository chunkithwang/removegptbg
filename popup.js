// Popup functionality
document.addEventListener('DOMContentLoaded', function() {
  const refreshButton = document.getElementById('refresh');
  const settingsButton = document.getElementById('settings');
  const statusElement = document.getElementById('status');

  // Check if we're on a ChatGPT page
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const currentTab = tabs[0];
    if (currentTab.url.includes('chatgpt.com')) {
      statusElement.className = 'status active';
      statusElement.innerHTML = '✅ 插件已激活，正在移除背景图片';
    } else {
      statusElement.className = 'status inactive';
      statusElement.innerHTML = '❌ 请访问 ChatGPT 网站以使用此插件';
    }
  });

  // Refresh button functionality
  refreshButton.addEventListener('click', function() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      chrome.tabs.reload(tabs[0].id);
      window.close();
    });
  });

  // Settings button functionality (placeholder)
  settingsButton.addEventListener('click', function() {
    // For now, just show an alert
    alert('设置功能即将推出！');
  });

  // Add manual trigger functionality
  const manualTriggerButton = document.createElement('button');
  manualTriggerButton.textContent = '手动移除';
  manualTriggerButton.className = 'btn-primary';
  manualTriggerButton.style.marginTop = '10px';
  
  manualTriggerButton.addEventListener('click', function() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      const currentTab = tabs[0];
      if (currentTab.url.includes('chatgpt.com')) {
        chrome.tabs.sendMessage(currentTab.id, { action: 'removeBackgrounds' }, function(response) {
          if (chrome.runtime.lastError) {
            console.log('Could not send message:', chrome.runtime.lastError.message);
          } else {
            console.log('Manual removal triggered');
          }
        });
      }
    });
  });

  document.querySelector('.buttons').appendChild(manualTriggerButton);
});
