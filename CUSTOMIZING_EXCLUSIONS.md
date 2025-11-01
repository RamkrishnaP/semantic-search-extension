# 🔒 Customizing Site Exclusions

## Default Excluded Sites

The extension automatically excludes these types of sites:
- ✅ Gmail & Google Accounts
- ✅ WhatsApp Web
- ✅ Outlook/Office 365
- ✅ Major US Banks (Bank of America, Chase, Wells Fargo, Citi)
- ✅ Payment services (PayPal, Venmo)

## How to Add More Exclusions

### Method 1: Edit manifest.json (Recommended)

1. **Open the extension folder**
2. **Edit `manifest.json`**
3. **Find the `exclude_matches` array** (around line 16)
4. **Add your patterns**

#### Valid Pattern Examples:

```json
"exclude_matches": [
  // Exact domain
  "*://example.com/*",
  
  // All subdomains
  "*://*.example.com/*",
  
  // Multiple specific sites
  "*://sensitive-site1.com/*",
  "*://sensitive-site2.com/*",
  
  // Bank sites
  "*://*.hsbc.com/*",
  "*://*.barclays.com/*",
  "*://*.deutschebank.com/*",
  
  // Healthcare
  "*://*.mychart.com/*",
  "*://*.healthgrades.com/*",
  
  // Financial
  "*://*.fidelity.com/*",
  "*://*.vanguard.com/*",
  "*://*.schwab.com/*",
  
  // Social media DMs
  "*://www.facebook.com/messages/*",
  "*://twitter.com/messages/*",
  "*://www.linkedin.com/messaging/*",
  
  // Work tools
  "*://*.slack.com/*",
  "*://*.teams.microsoft.com/*",
  "*://*.zoom.us/*",
  
  // Password managers
  "*://*.1password.com/*",
  "*://*.lastpass.com/*",
  "*://*.bitwarden.com/*"
]
```

### Method 2: Pattern Syntax Rules

#### ✅ VALID Patterns:
```
*://example.com/*              → Matches example.com
*://*.example.com/*            → Matches all subdomains
*://mail.example.com/*         → Matches specific subdomain
https://example.com/*          → HTTPS only
*://example.com/path/*         → Specific path
*://example.*/path/*           → Wildcard in TLD (works!)
```

#### ❌ INVALID Patterns (will cause errors):
```
*://*.bank.*/*                 → Can't use * in middle of domain
*://bank*/*                    → Can't use * at start of domain
example.com/*                  → Missing protocol
*://*bank.com/*                → Can't use * before domain
```

### Method 3: By Category

Here are pre-made patterns for common categories:

#### Banking & Finance
```json
"*://*.bankofamerica.com/*",
"*://*.chase.com/*",
"*://*.wellsfargo.com/*",
"*://*.citibank.com/*",
"*://*.usbank.com/*",
"*://*.capitalone.com/*",
"*://*.americanexpress.com/*",
"*://*.discover.com/*",
"*://*.ally.com/*",
"*://*.schwab.com/*",
"*://*.fidelity.com/*",
"*://*.vanguard.com/*",
"*://*.tdameritrade.com/*",
"*://*.etrade.com/*"
```

#### Healthcare
```json
"*://*.mychart.com/*",
"*://*.epic.com/*",
"*://*.cerner.com/*",
"*://*.healthgrades.com/*",
"*://*.zocdoc.com/*",
"*://*.webmd.com/account/*"
```

#### Email & Messaging
```json
"*://mail.google.com/*",
"*://outlook.live.com/*",
"*://outlook.office.com/*",
"*://mail.yahoo.com/*",
"*://mail.protonmail.com/*",
"*://*.whatsapp.com/*",
"*://web.telegram.org/*",
"*://discord.com/channels/*",
"*://*.slack.com/*"
```

#### Payment Services
```json
"*://*.paypal.com/*",
"*://*.venmo.com/*",
"*://*.cashapp.com/*",
"*://*.stripe.com/*",
"*://*.square.com/*",
"*://*.zelle.com/*"
```

#### Password Managers
```json
"*://*.1password.com/*",
"*://*.lastpass.com/*",
"*://*.bitwarden.com/*",
"*://*.dashlane.com/*",
"*://vault.bitwarden.com/*"
```

#### Work & Productivity (Optional)
```json
"*://*.notion.so/*",
"*://*.asana.com/*",
"*://*.trello.com/*",
"*://*.monday.com/*",
"*://*.jira.atlassian.com/*"
```

## Complete Example

Here's a comprehensive exclusion list:

```json
{
  "manifest_version": 3,
  "name": "Semantic Web Search",
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"],
      "exclude_matches": [
        // Email
        "*://mail.google.com/*",
        "*://outlook.live.com/*",
        "*://outlook.office.com/*",
        
        // Messaging
        "*://*.whatsapp.com/*",
        "*://web.whatsapp.com/*",
        "*://web.telegram.org/*",
        "*://*.slack.com/*",
        
        // Banking
        "*://*.bankofamerica.com/*",
        "*://*.chase.com/*",
        "*://*.wellsfargo.com/*",
        "*://*.citibank.com/*",
        
        // Payment
        "*://*.paypal.com/*",
        "*://*.venmo.com/*",
        "*://*.stripe.com/*",
        
        // Google Accounts
        "*://accounts.google.com/*",
        "*://myaccount.google.com/*",
        
        // Password Managers
        "*://*.1password.com/*",
        "*://*.lastpass.com/*",
        "*://*.bitwarden.com/*",
        
        // Healthcare
        "*://*.mychart.com/*",
        
        // Social Media DMs
        "*://www.facebook.com/messages/*",
        "*://twitter.com/messages/*"
      ]
    }
  ]
}
```

## Testing Your Exclusions

1. **Save manifest.json**
2. **Reload the extension:**
   - Go to `chrome://extensions/`
   - Click the refresh icon on your extension
3. **Test:**
   - Visit an excluded site
   - Open extension popup
   - Check stats - page count shouldn't increase
4. **Verify in Console:**
   - Open DevTools (F12) on excluded site
   - Should see no content script activity

## Troubleshooting

### Error: "Invalid host wildcard"
**Problem:** Using `*` in invalid positions
**Solution:** Use exact domains or `*.subdomain.com` format

### Error: "Invalid URL pattern"
**Problem:** Missing protocol or wrong syntax
**Solution:** Always start with `*://` or `https://`

### Sites Still Being Captured
**Problem:** Pattern doesn't match the actual URL
**Solution:** 
1. Visit the site
2. Copy the exact URL from address bar
3. Create pattern from that URL
4. Test pattern before adding

### Extension Won't Load
**Problem:** Syntax error in JSON
**Solution:**
1. Validate JSON at jsonlint.com
2. Check for:
   - Missing commas
   - Extra commas at end of arrays
   - Missing quotes
   - Unmatched brackets

## Advanced: Dynamic Exclusions

For power users who want more control, you can modify `content.js`:

```javascript
// At the top of content.js, add:
const CUSTOM_EXCLUSIONS = [
  /sensitive-keyword/i,
  /private-data/i,
  /confidential/i
];

// Then modify the extraction function:
function shouldExtractContent() {
  const url = window.location.href.toLowerCase();
  const title = document.title.toLowerCase();
  
  // Check custom patterns
  for (const pattern of CUSTOM_EXCLUSIONS) {
    if (pattern.test(url) || pattern.test(title)) {
      return false;
    }
  }
  
  return true;
}
```

## Privacy Best Practices

### Recommended Exclusions:
1. ✅ **All banking and financial sites**
2. ✅ **Email and messaging platforms**
3. ✅ **Healthcare portals**
4. ✅ **Password managers**
5. ✅ **Payment processors**
6. ✅ **Government/tax sites**
7. ✅ **Social media DMs**

### Optional Exclusions:
- Work collaboration tools (if sensitive)
- Personal cloud storage (Dropbox, etc.)
- Dating sites
- Legal document sites
- HR/payroll portals

## Quick Add: Copy & Paste

Want comprehensive protection? Copy this into your `exclude_matches` array:

```json
"exclude_matches": [
  "*://mail.google.com/*",
  "*://outlook.live.com/*",
  "*://outlook.office.com/*",
  "*://*.whatsapp.com/*",
  "*://web.whatsapp.com/*",
  "*://accounts.google.com/*",
  "*://myaccount.google.com/*",
  "*://*.bankofamerica.com/*",
  "*://*.chase.com/*",
  "*://*.wellsfargo.com/*",
  "*://*.citibank.com/*",
  "*://*.usbank.com/*",
  "*://*.capitalone.com/*",
  "*://*.paypal.com/*",
  "*://*.venmo.com/*",
  "*://*.stripe.com/*",
  "*://*.1password.com/*",
  "*://*.lastpass.com/*",
  "*://*.bitwarden.com/*",
  "*://*.mychart.com/*",
  "*://*.slack.com/*",
  "*://web.telegram.org/*",
  "*://www.facebook.com/messages/*",
  "*://twitter.com/messages/*"
]
```

## Need Help?

If you're unsure about a pattern:
1. Test it in a separate manifest copy
2. Use Chrome's pattern tester
3. Check the console for errors
4. Start with specific domains first

## Remember

- **More exclusions = Better privacy**
- **But don't over-exclude** - you want to capture useful content
- **Test after each change**
- **Keep a backup** of your manifest.json

---

**🔒 Privacy is important! Take time to properly configure your exclusions.**
