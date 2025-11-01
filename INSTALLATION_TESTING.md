# 🎯 Installation & Testing Guide

## Quick Install (2 Minutes)

### Step 1: Extract Files
```bash
# If you have the zip file:
unzip semantic-search-extension.zip

# Or just use the semantic-search-extension folder directly
```

### Step 2: Load in Chrome
1. Open Chrome browser
2. Type `chrome://extensions/` in the address bar
3. Toggle **"Developer mode"** ON (top-right corner)
4. Click **"Load unpacked"** button
5. Select the `semantic-search-extension` folder
6. ✅ Extension installed!

### Step 3: Verify Installation
1. Look for the purple magnifying glass icon in your Chrome toolbar
2. Click it - you should see the extension popup
3. Stats should show "0 Pages Indexed" and "❌ FAISS Index"

## Testing Methods

### Method 1: Test with Sample Data (Fastest - 10 minutes)

**Perfect for: Quick demo or testing without real browsing data**

1. **Use Provided Sample Data:**
   ```bash
   # Sample data already generated in:
   semantic-search-extension/sample-browsing-data.json
   ```

2. **Upload to Colab:**
   - Open Google Colab: https://colab.research.google.com/
   - Upload `FAISS_Index_Generator.ipynb`
   - Run all cells
   - Upload `sample-browsing-data.json` when prompted
   - Wait ~5 minutes for processing
   - Download `extension_index.json`

3. **Load Index in Extension:**
   - Click extension icon
   - Click "Load Index" button
   - Select downloaded `extension_index.json`
   - ✅ Ready to search!

4. **Try Sample Searches:**
   - "machine learning"
   - "docker containers"
   - "react hooks"
   - "REST API"
   - "neural networks"

### Method 2: Test with Keyword Search (Immediate - 0 setup)

**Perfect for: Testing UI/UX without generating embeddings**

1. **Generate More Sample Data (Optional):**
   ```bash
   cd semantic-search-extension
   python3 generate_sample_data.py
   ```

2. **Manually Add Data (Simulate Browsing):**
   - Open Chrome DevTools on extension popup (F12)
   - Go to Console tab
   - Paste this code:
   ```javascript
   chrome.storage.local.set({
     pageData: [
       {
         url: 'https://example.com/page1',
         title: 'Python Tutorial',
         content: 'Learn Python programming with examples and tutorials',
         chunks: [{text: 'Python programming tutorial', startIndex: 0}],
         timestamp: new Date().toISOString()
       },
       {
         url: 'https://example.com/page2',
         title: 'JavaScript Guide',
         content: 'Complete guide to JavaScript ES6 features',
         chunks: [{text: 'JavaScript ES6 guide', startIndex: 0}],
         timestamp: new Date().toISOString()
       }
     ]
   }, () => {
     console.log('Sample data added!');
     location.reload();
   });
   ```

3. **Test Keyword Search:**
   - Refresh the popup
   - Search for "Python" or "JavaScript"
   - Click results (they open example.com)

### Method 3: Test with Real Browsing (Most Realistic - 1 week)

**Perfect for: Production testing with your actual browsing data**

1. **Browse Normally:**
   - Just use Chrome as usual for a few days
   - Extension auto-captures content
   - Check stats to see pages indexed

2. **Export & Process:**
   - Click "Export Data" in extension
   - Upload to Colab notebook
   - Generate FAISS index
   - Import back to extension

3. **Real Search:**
   - Search for topics you actually browsed
   - See real highlighting on real pages!

## Verification Checklist

### Basic Functionality
- [ ] Extension icon appears in toolbar
- [ ] Popup opens when clicking icon
- [ ] Stats display correctly
- [ ] Export button downloads JSON file
- [ ] Clear All button works

### Content Extraction
- [ ] Browse to a test page (e.g., Wikipedia)
- [ ] Wait 2 seconds
- [ ] Open extension popup
- [ ] Stats should show 1+ page indexed

### Search (Keyword Mode)
- [ ] Add some test data
- [ ] Type a search query
- [ ] Press Enter or click Search
- [ ] Results appear
- [ ] Clicking result opens page

### Index Loading
- [ ] Generate index with sample data
- [ ] Click "Load Index"
- [ ] Select JSON file
- [ ] Index Status changes to ✅
- [ ] No errors in console

### Highlighting
- [ ] Perform a search
- [ ] Click a result
- [ ] New tab opens
- [ ] Text is highlighted in yellow
- [ ] Page scrolls to highlight

## Common Issues & Solutions

### Issue: Extension doesn't appear
**Solution:** 
- Check Developer mode is ON
- Try removing and re-adding extension
- Restart Chrome

### Issue: No pages being captured
**Solution:**
- Check if site is in exclusion list
- Look for errors in Console (F12)
- Verify content.js loaded (check Sources tab)

### Issue: Search returns no results
**Solution:**
- Check stats - any pages indexed?
- Try simpler search terms
- Verify data in storage (DevTools → Application → Storage)

### Issue: Highlighting doesn't work
**Solution:**
- Some sites block content scripts (normal)
- Try on a different site
- Check Console for errors

### Issue: Index upload fails
**Solution:**
- Verify JSON file format
- Check file size (should be < 50MB)
- Clear old data first
- Try re-generating index

## Testing Scenarios

### Scenario 1: Developer Testing
```
Goal: Test all features quickly
Time: 15 minutes

Steps:
1. Load extension
2. Use sample data
3. Generate index in Colab
4. Load index
5. Try all search queries
6. Test highlighting
7. Export data again
8. Clear all data
```

### Scenario 2: User Acceptance Testing
```
Goal: Simulate real usage
Time: 1 week

Steps:
1. Load extension
2. Browse normally for a week
3. Check stats daily
4. Export data after 1 week
5. Generate index
6. Load index
7. Test semantic search
8. Compare with keyword search
```

### Scenario 3: Performance Testing
```
Goal: Test with large data
Time: 1 hour

Steps:
1. Generate 1000 sample pages
2. Load in extension storage
3. Test search speed
4. Generate large FAISS index
5. Test search with index
6. Measure response times
7. Check memory usage
```

## Performance Benchmarks

### Expected Performance:

| Metric | Target | Method |
|--------|--------|--------|
| Extension load | < 100ms | Check in chrome://extensions |
| Content extraction | < 100ms | Console.time() in content.js |
| Storage per page | ~10 KB | Check chrome.storage.local |
| Keyword search | < 50ms | Console.time() in search |
| Semantic search | < 200ms | Console.time() with index |
| Index upload | < 5s | Time file selection to load |
| Highlighting | < 100ms | Time from click to highlight |

### How to Measure:
```javascript
// In browser console:
console.time('search');
// Perform search
console.timeEnd('search');
```

## Debugging Tips

### Enable Verbose Logging
Add to background.js:
```javascript
const DEBUG = true;
function log(...args) {
  if (DEBUG) console.log('[SemanticSearch]', ...args);
}
```

### Inspect Storage
```javascript
// In console:
chrome.storage.local.get(null, (data) => {
  console.log('All data:', data);
});
```

### Check Content Script
```javascript
// In page console:
chrome.runtime.sendMessage({action: 'getStats'}, (response) => {
  console.log('Stats:', response);
});
```

### Monitor Network
- Open DevTools → Network tab
- Look for any failed requests
- Check timing of operations

## Next Steps After Testing

### If Everything Works:
1. ✅ Start using it daily!
2. 📊 Re-generate index weekly
3. 🎨 Customize exclusions if needed
4. 🚀 Share with friends

### If You Want to Contribute:
1. 🐛 Report bugs in issues
2. 💡 Suggest features
3. 🔧 Submit pull requests
4. 📖 Improve documentation

### If You Want to Extend:
1. 📱 Add mobile support
2. ☁️ Add cloud sync
3. 🎨 Improve UI/UX
4. 🤖 Add more ML models

## Support

### Resources:
- **README.md** - Complete documentation
- **QUICKSTART.md** - 5-minute guide
- **Colab Notebook** - Indexing guide
- **Sample Data** - For testing

### Help:
- Check troubleshooting section
- Review code comments
- Test with sample data first
- Start with keyword search

---

## 🎉 Ready to Search!

**You're all set!** The extension is powerful, flexible, and ready to use.

**Happy searching! 🔍**
