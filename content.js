// Content script to remove ChatGPT background images
(function() {
  'use strict';

  // Function to remove background elements
  function removeBackgroundElements() {
    // Remove images with burrito-nux URLs
    const images = document.querySelectorAll('img[src*="persistent.oaistatic.com/burrito-nux"], img[srcset*="persistent.oaistatic.com/burrito-nux"]');
    images.forEach(img => {
      img.remove();
      console.log('Removed ChatGPT background image:', img.src || img.srcset);
    });

    // Remove source elements with burrito-nux URLs
    const sources = document.querySelectorAll('source[srcset*="persistent.oaistatic.com/burrito-nux"]');
    sources.forEach(source => {
      source.remove();
      console.log('Removed ChatGPT background source:', source.srcset);
    });

    // Remove images with specific background classes
    const backgroundImages = document.querySelectorAll('img.absolute.inset-0.h-full.w-full[alt=""][aria-hidden="true"]');
    backgroundImages.forEach(img => {
      if (img.src && img.src.includes('persistent.oaistatic.com')) {
        img.remove();
        console.log('Removed ChatGPT background image by class:', img.src);
      }
    });

    // Remove blur background images
    const blurImages = document.querySelectorAll('img[class*="blur-2xl"], img[class*="opacity-50"], img[class*="opacity-30"]');
    blurImages.forEach(img => {
      if (img.src && img.src.includes('persistent.oaistatic.com')) {
        img.remove();
        console.log('Removed ChatGPT blur background:', img.src);
      }
    });

    // Remove pictures containing these backgrounds
    const pictures = document.querySelectorAll('picture');
    pictures.forEach(picture => {
      const hasBackgroundSource = picture.querySelector('source[srcset*="persistent.oaistatic.com/burrito-nux"]');
      if (hasBackgroundSource) {
        picture.remove();
        console.log('Removed ChatGPT background picture element');
      }
    });
  }

  // Initial removal
  removeBackgroundElements();

  // Watch for DOM changes and remove any newly added background elements
  const observer = new MutationObserver(function(mutations) {
    let shouldCheck = false;
    
    mutations.forEach(function(mutation) {
      if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
        shouldCheck = true;
      }
    });

    if (shouldCheck) {
      removeBackgroundElements();
    }
  });

  // Start observing
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Also run when DOM is fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', removeBackgroundElements);
  }

  // Run again after a short delay to catch any late-loading elements
  setTimeout(removeBackgroundElements, 1000);
  setTimeout(removeBackgroundElements, 3000);

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'removeBackgrounds') {
      removeBackgroundElements();
      sendResponse({ success: true });
    }
  });

  console.log('ChatGPT Background Remover: Content script loaded');
})();
