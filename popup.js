// Popup script
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const resultsDiv = document.getElementById('results');
  const exportBtn = document.getElementById('exportBtn');
  const uploadIndex = document.getElementById('uploadIndex');
  const clearBtn = document.getElementById('clearBtn');
  
  // Load stats on popup open
  loadStats();
  
  // Search functionality
  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      performSearch();
    }
  });
  
  // Export data
  exportBtn.addEventListener('click', exportData);
  
  // Upload index
  uploadIndex.addEventListener('change', handleIndexUpload);
  
  // Clear data
  clearBtn.addEventListener('click', clearAllData);
  
  function performSearch() {
    const query = searchInput.value.trim();
    if (!query) {
      showMessage('Please enter a search query');
      return;
    }
    
    showLoading();
    
    chrome.runtime.sendMessage(
      { action: 'search', query: query },
      function(response) {
        if (response && response.success) {
          displayResults(response.results, query);
        } else {
          showMessage('Search failed: ' + (response?.error || 'Unknown error'));
        }
      }
    );
  }
  
  function displayResults(results, query) {
    if (!results || results.length === 0) {
      resultsDiv.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">😔</div>
          <p>No results found for "${query}"</p>
        </div>
      `;
      return;
    }
    
    resultsDiv.innerHTML = results.map(result => `
      <div class="result-item" data-url="${escapeHtml(result.url)}" data-snippet="${escapeHtml(result.snippet || '')}">
        <div class="result-title">${escapeHtml(result.title || 'Untitled')}</div>
        <div class="result-url">${escapeHtml(result.url)}</div>
        <div class="result-snippet">${escapeHtml(truncate(result.snippet || '', 150))}</div>
        ${result.score ? `<span class="result-score">Score: ${result.score}</span>` : ''}
      </div>
    `).join('');
    
    // Add click handlers to results
    document.querySelectorAll('.result-item').forEach(item => {
      item.addEventListener('click', function() {
        const url = this.getAttribute('data-url');
        const snippet = this.getAttribute('data-snippet');
        openAndHighlight(url, snippet);
      });
    });
  }
  
  function openAndHighlight(url, snippet) {
    // Open the URL in a new tab
    chrome.tabs.create({ url: url }, function(tab) {
      // Wait for the tab to load
      chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
        if (tabId === tab.id && info.status === 'complete') {
          chrome.tabs.onUpdated.removeListener(listener);
          
          // Send message to highlight text
          setTimeout(() => {
            chrome.tabs.sendMessage(tabId, {
              action: 'highlightText',
              text: snippet
            });
          }, 500);
        }
      });
    });
    
    // Close the popup
    window.close();
  }
  
  function loadStats() {
    chrome.runtime.sendMessage({ action: 'getStats' }, function(response) {
      if (response && response.success) {
        document.getElementById('totalPages').textContent = response.stats.totalPages;
        document.getElementById('indexStatus').textContent = response.stats.hasIndex ? '✅' : '❌';
      }
    });
  }
  
  function exportData() {
    showLoading();
    
    chrome.runtime.sendMessage({ action: 'exportData' }, function(response) {
      if (response && response.success) {
        // Download the data as JSON
        const dataStr = JSON.stringify(response.data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `browsing-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        showMessage(`Exported ${response.data.totalPages} pages! Upload this file to Colab to generate FAISS index.`);
        loadStats();
      } else {
        showMessage('Export failed: ' + (response?.error || 'Unknown error'));
      }
    });
  }
  
  function handleIndexUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    showLoading();
    
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const indexData = JSON.parse(e.target.result);
        
        chrome.runtime.sendMessage({
          action: 'loadIndex',
          indexData: indexData.index,
          metadata: indexData.metadata
        }, function(response) {
          if (response && response.success) {
            showMessage('FAISS index loaded successfully! You can now perform semantic search.');
            loadStats();
          } else {
            showMessage('Failed to load index: ' + (response?.error || 'Unknown error'));
          }
        });
      } catch (error) {
        showMessage('Invalid index file: ' + error.message);
      }
    };
    reader.readAsText(file);
  }
  
  function clearAllData() {
    if (!confirm('Are you sure you want to clear all browsing data and the FAISS index? This cannot be undone.')) {
      return;
    }
    
    showLoading();
    
    chrome.runtime.sendMessage({ action: 'clearData' }, function(response) {
      if (response && response.success) {
        showMessage('All data cleared successfully');
        loadStats();
      } else {
        showMessage('Failed to clear data');
      }
    });
  }
  
  function showLoading() {
    resultsDiv.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <p>Processing...</p>
      </div>
    `;
  }
  
  function showMessage(message) {
    resultsDiv.innerHTML = `
      <div class="empty-state">
        <p>${escapeHtml(message)}</p>
      </div>
    `;
  }
  
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  function truncate(str, length) {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
  }
});
