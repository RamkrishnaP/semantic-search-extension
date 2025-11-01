// Content script - extracts text from web pages
(function() {
  'use strict';

  // Extract clean text from the page
  function extractPageContent() {
    // Remove script, style, and other non-content elements
    const elementsToRemove = document.querySelectorAll('script, style, noscript, iframe, nav, footer, header[role="banner"]');
    const clone = document.body.cloneNode(true);
    
    clone.querySelectorAll('script, style, noscript, iframe, nav, footer, header[role="banner"]').forEach(el => el.remove());
    
    // Get text content
    let text = clone.innerText || clone.textContent || '';
    
    // Clean up the text
    text = text.replace(/\s+/g, ' ').trim();
    
    return text;
  }

  // Split text into chunks for better semantic search
  function chunkText(text, chunkSize = 500, overlap = 50) {
    const words = text.split(' ');
    const chunks = [];
    
    for (let i = 0; i < words.length; i += chunkSize - overlap) {
      const chunk = words.slice(i, i + chunkSize).join(' ');
      if (chunk.trim().length > 50) { // Minimum chunk size
        chunks.push({
          text: chunk,
          startIndex: i
        });
      }
    }
    
    return chunks;
  }

  // Listen for messages from background script
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'extractContent') {
      try {
        const content = extractPageContent();
        const chunks = chunkText(content);
        
        sendResponse({
          success: true,
          url: window.location.href,
          title: document.title,
          content: content,
          chunks: chunks,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        sendResponse({
          success: false,
          error: error.message
        });
      }
      return true; // Keep channel open for async response
    }
    
    if (request.action === 'highlightText') {
      try {
        highlightTextOnPage(request.text);
        sendResponse({ success: true });
      } catch (error) {
        sendResponse({ success: false, error: error.message });
      }
      return true;
    }
  });

  // Highlight text on the page
  function highlightTextOnPage(searchText) {
    // Remove existing highlights
    document.querySelectorAll('.semantic-search-highlight').forEach(el => {
      const parent = el.parentNode;
      parent.replaceChild(document.createTextNode(el.textContent), el);
      parent.normalize();
    });

    if (!searchText || searchText.length < 3) return;

    // Find and highlight text
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function(node) {
          // Skip script and style elements
          if (node.parentElement.tagName === 'SCRIPT' || 
              node.parentElement.tagName === 'STYLE' ||
              node.parentElement.classList.contains('semantic-search-highlight')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodesToHighlight = [];
    const searchWords = searchText.toLowerCase().split(' ').filter(w => w.length > 3);
    
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.textContent.toLowerCase();
      
      // Check if any search words appear in this text node
      const hasMatch = searchWords.some(word => text.includes(word));
      
      if (hasMatch) {
        nodesToHighlight.push(node);
      }
    }

    // Highlight the nodes
    nodesToHighlight.forEach(node => {
      const span = document.createElement('span');
      span.className = 'semantic-search-highlight';
      span.style.backgroundColor = '#ffff00';
      span.style.padding = '2px';
      span.style.borderRadius = '2px';
      span.textContent = node.textContent;
      
      node.parentNode.replaceChild(span, node);
    });

    // Scroll to first highlight
    const firstHighlight = document.querySelector('.semantic-search-highlight');
    if (firstHighlight) {
      firstHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // Auto-extract content when page loads (after a short delay)
  setTimeout(() => {
    chrome.runtime.sendMessage({
      action: 'pageLoaded',
      url: window.location.href
    });
  }, 2000);
})();
