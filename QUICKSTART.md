# 🚀 Quick Start Guide

Get up and running with Semantic Web Search in 5 minutes!

## Step 1: Install the Extension (1 minute)

1. Open Chrome
2. Go to `chrome://extensions/`
3. Toggle "Developer mode" ON (top-right)
4. Click "Load unpacked"
5. Select this folder
6. ✅ Extension installed!

## Step 2: Browse the Web (ongoing)

- Just browse normally! 
- The extension captures content automatically
- Click the extension icon to see stats

**Note**: Sensitive sites (Gmail, WhatsApp, banking) are automatically skipped.

## Step 3: Try Basic Search (1 minute)

1. Click the extension icon
2. Type a search query (e.g., "python tutorial")
3. Press Enter
4. Click any result to open and highlight!

**Works immediately** - no setup needed for keyword search!

## Step 4: Enable Semantic Search (Optional, 5-10 minutes)

For AI-powered semantic search:

### 4a. Export Your Data

1. Click the extension icon
2. Click "Export Data" button
3. Save the JSON file

### 4b. Generate FAISS Index on Colab

1. Open Google Colab: https://colab.research.google.com/
2. Upload the `FAISS_Index_Generator.ipynb` notebook from this folder
3. Run all cells (Runtime → Run all)
4. When prompted, upload your exported JSON file
5. Wait 5-10 minutes for processing
6. Download the `extension_index.json` file

### 4c. Load the Index

1. Click the extension icon
2. Click "Load Index"
3. Select the downloaded `extension_index.json` file
4. ✅ Semantic search enabled!

## Step 5: Search Semantically! (instant)

Now try natural language queries:

- "how to build a REST API"
- "machine learning tutorials"  
- "debugging authentication errors"
- "react component patterns"

The extension finds relevant content even without exact keyword matches! 🎉

## 🎯 Tips

- **Re-index periodically**: Export and re-generate the index every few weeks
- **Check stats**: Click the extension icon to see indexed pages
- **Clear data**: Use "Clear All" to reset if needed
- **Exclude sites**: Edit `manifest.json` to add more exclusions

## 🔥 Example Workflow

1. Browse for a week (captures 100-500 pages)
2. Export data once
3. Generate index on Colab (5 mins)
4. Load index back
5. Search forever! 🚀

---

**Need Help?** See the full README.md for detailed documentation.

**Troubleshooting?** Check the Troubleshooting section in README.md.

**Want to improve?** The code is clean and well-commented - contribute!
