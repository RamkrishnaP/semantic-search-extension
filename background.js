// Background script - coordinates data collection and search
let pageData = [];
let faissIndex = null;
let indexMetadata = null;

// Listen for page loads
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'pageLoaded') {
    // Extract content from the page
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'extractContent' }, (response) => {
          if (response && response.success) {
            savePageData(response);
          }
        });
      }
    });
  }
  
  if (request.action === 'search') {
    performSearch(request.query).then(results => {
      sendResponse({ success: true, results: results });
    }).catch(error => {
      sendResponse({ success: false, error: error.message });
    });
    return true; // Keep channel open for async response
  }
  
  if (request.action === 'exportData') {
    exportDataForIndexing().then(data => {
      sendResponse({ success: true, data: data });
    });
    return true;
  }
  
  if (request.action === 'getStats') {
    getStats().then(stats => {
      sendResponse({ success: true, stats: stats });
    });
    return true;
  }
  
  if (request.action === 'clearData') {
    clearAllData().then(() => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'loadIndex') {
    // This will be called when user uploads the FAISS index
    loadFAISSIndex(request.indexData, request.metadata).then(() => {
      sendResponse({ success: true });
    }).catch(error => {
      sendResponse({ success: false, error: error.message });
    });
    return true;
  }
});

// Save page data
async function savePageData(data) {
  try {
    // Load existing data
    const result = await chrome.storage.local.get(['pageData']);
    let existingData = result.pageData || [];
    
    // Check if URL already exists
    const existingIndex = existingData.findIndex(p => p.url === data.url);
    
    if (existingIndex !== -1) {
      // Update existing entry
      existingData[existingIndex] = data;
    } else {
      // Add new entry
      existingData.push(data);
    }
    
    // Keep only last 1000 pages to avoid storage issues
    if (existingData.length > 1000) {
      existingData = existingData.slice(-1000);
    }
    
    // Save back to storage
    await chrome.storage.local.set({ pageData: existingData });
    console.log('Saved page data for:', data.url);
  } catch (error) {
    console.error('Error saving page data:', error);
  }
}

// Export data for indexing
async function exportDataForIndexing() {
  const result = await chrome.storage.local.get(['pageData']);
  const data = result.pageData || [];
  
  // Format data for FAISS indexing
  const exportData = {
    pages: data.map((page, idx) => ({
      id: idx,
      url: page.url,
      title: page.title,
      content: page.content,
      chunks: page.chunks || [],
      timestamp: page.timestamp
    })),
    totalPages: data.length,
    exportDate: new Date().toISOString()
  };
  
  return exportData;
}

// Perform search (will use FAISS index if available, otherwise fallback to keyword search)
async function performSearch(query) {
  const result = await chrome.storage.local.get(['pageData', 'faissIndex', 'indexMetadata']);
  const pages = result.pageData || [];
  
  if (result.faissIndex && result.indexMetadata) {
    // Use FAISS-based semantic search
    return semanticSearch(query, result.faissIndex, result.indexMetadata, pages);
  } else {
    // Fallback to keyword search
    return keywordSearch(query, pages);
  }
}

// Semantic search using FAISS index
async function semanticSearch(query, indexData, metadata, pages) {
  // The index contains pre-computed results for common queries
  // Try to find the best matching pre-computed query
  
  const queryLower = query.toLowerCase().trim();
  const queryWords = queryLower.split(' ').filter(w => w.length > 2);
  
  console.log('Searching for:', queryLower);
  console.log('Available index queries:', Object.keys(indexData));
  
  // First, try exact match
  if (indexData[queryLower]) {
    console.log('Exact match found!');
    return indexData[queryLower].slice(0, 10);
  }
  
  // Try partial matches - find queries that contain any of the search words
  let bestMatch = null;
  let bestScore = 0;
  let bestQuery = null;
  
  for (const [indexQuery, results] of Object.entries(indexData)) {
    let score = 0;
    
    // Check how many query words appear in the index query
    queryWords.forEach(word => {
      if (indexQuery.includes(word)) {
        score += 2; // Higher weight for query word in index
      }
    });
    
    // Also check reverse - how many index query words appear in user query
    const indexWords = indexQuery.split(' ').filter(w => w.length > 2);
    indexWords.forEach(word => {
      if (queryLower.includes(word)) {
        score += 1;
      }
    });
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = results;
      bestQuery = indexQuery;
    }
  }
  
  // If we found a decent match, return those results
  if (bestMatch && bestScore > 0) {
    console.log(`Using pre-computed query: "${bestQuery}" (score: ${bestScore})`);
    return bestMatch.slice(0, 10);
  }
  
  console.log('No pre-computed match, searching metadata.results...');
  
  // If no pre-computed match, search through all items in metadata.results
  if (metadata && metadata.results && Array.isArray(metadata.results)) {
    return keywordSearchInMetadata(query, metadata.results);
  }
  
  // Final fallback to keyword search in pages
  console.log('Falling back to keyword search in local pages...');
  return keywordSearch(query, pages);
}

// Keyword search in metadata results
function keywordSearchInMetadata(query, allResults) {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(' ').filter(w => w.length > 2);
  
  const results = allResults.map(item => {
    let score = 0;
    const titleLower = (item.title || '').toLowerCase();
    const textLower = (item.text || '').toLowerCase();
    const urlLower = (item.url || '').toLowerCase();
    
    // Calculate relevance score
    queryWords.forEach(word => {
      // Title matches are weighted highest
      const titleMatches = (titleLower.match(new RegExp(word, 'g')) || []).length;
      score += titleMatches * 10;
      
      // Text matches
      const textMatches = (textLower.match(new RegExp(word, 'g')) || []).length;
      score += textMatches * 2;
      
      // URL matches
      const urlMatches = (urlLower.match(new RegExp(word, 'g')) || []).length;
      score += urlMatches * 5;
    });
    
    return {
      url: item.url,
      title: item.title,
      score: score,
      snippet: item.text ? item.text.substring(0, 200) + '...' : '',
      timestamp: item.timestamp
    };
  }).filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
  
  console.log(`Found ${results.length} results in metadata`);
  return results;
}

// Keyword-based search (fallback)
function keywordSearch(query, pages) {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(' ').filter(w => w.length > 2);
  
  const results = pages.map(page => {
    let score = 0;
    const contentLower = (page.content || '').toLowerCase();
    const titleLower = (page.title || '').toLowerCase();
    
    // Calculate relevance score
    queryWords.forEach(word => {
      // Title matches are weighted higher
      const titleMatches = (titleLower.match(new RegExp(word, 'g')) || []).length;
      score += titleMatches * 10;
      
      // Content matches
      const contentMatches = (contentLower.match(new RegExp(word, 'g')) || []).length;
      score += contentMatches;
    });
    
    // Find best matching chunk
    let bestChunk = null;
    let bestChunkScore = 0;
    
    if (page.chunks) {
      page.chunks.forEach(chunk => {
        const chunkLower = chunk.text.toLowerCase();
        let chunkScore = 0;
        
        queryWords.forEach(word => {
          const matches = (chunkLower.match(new RegExp(word, 'g')) || []).length;
          chunkScore += matches;
        });
        
        if (chunkScore > bestChunkScore) {
          bestChunkScore = chunkScore;
          bestChunk = chunk.text;
        }
      });
    }
    
    return {
      url: page.url,
      title: page.title,
      score: score,
      snippet: bestChunk || (page.content || '').substring(0, 200) + '...',
      timestamp: page.timestamp
    };
  }).filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
  
  return results;
}

// Get statistics
async function getStats() {
  const result = await chrome.storage.local.get(['pageData', 'faissIndex']);
  const pages = result.pageData || [];
  
  return {
    totalPages: pages.length,
    hasIndex: !!result.faissIndex,
    oldestPage: pages.length > 0 ? pages[0].timestamp : null,
    newestPage: pages.length > 0 ? pages[pages.length - 1].timestamp : null
  };
}

// Clear all data
async function clearAllData() {
  await chrome.storage.local.clear();
  pageData = [];
  faissIndex = null;
  indexMetadata = null;
}

// Load FAISS index from user upload
async function loadFAISSIndex(indexData, metadata) {
  await chrome.storage.local.set({
    faissIndex: indexData,
    indexMetadata: metadata
  });
  faissIndex = indexData;
  indexMetadata = metadata;
}

console.log('Semantic Search Extension background script loaded');
