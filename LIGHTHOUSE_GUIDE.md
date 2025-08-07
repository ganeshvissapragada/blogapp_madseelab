# Running Lighthouse Audits on BlogSphere

This guide provides instructions for running accurate Lighthouse audits on the BlogSphere application.

## The Problem

When running Lighthouse audits with service workers, you might encounter this error:
> "Multiple tabs are being controlled by the same service worker. Close your other tabs on the same origin to audit this page."

This happens because:
1. Service workers can control multiple tabs
2. This can interfere with the Lighthouse audit process
3. Cached resources might affect performance metrics

## Solution

We've implemented a special Lighthouse audit mode that automatically:
- Disables the service worker registration
- Unregisters any existing service workers for the domain
- Creates a clean environment for accurate testing

## How to Run a Lighthouse Audit

### Method 1: Using the Provided Script

1. Run the Lighthouse audit script:
   ```bash
   npm run lighthouse
   ```
   
2. When the server starts, open Chrome and navigate to:
   ```
   http://localhost:3000?lighthouse
   ```
   
3. Open Chrome DevTools (F12 or Cmd+Option+I)

4. Go to the Lighthouse tab

5. Configure the audit as needed and click "Analyze page load"

6. Wait for the audit to complete

7. Press Ctrl+C in the terminal when done to stop the server

### Method 2: Manual Approach

If you prefer to run the audit manually:

1. Make sure no other tabs with the same origin are open

2. Start your application with:
   ```bash
   npm run build && npx serve -s dist
   ```
   
3. Navigate to:
   ```
   http://localhost:3000?lighthouse
   ```

4. Open Chrome DevTools and run the Lighthouse audit

## Additional Tips for Accurate Results

1. Use an Incognito window for the most accurate results

2. Disable all browser extensions during the audit

3. Close all unnecessary tabs and applications

4. Consider using the Lighthouse CLI for automated testing

5. Run multiple audits and average the results for more consistent metrics
