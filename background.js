// Register a new button that calls this function when clicked
browser.browserAction.onClicked.addListener(async () => {
    // Get current active tab
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });

    // ! Exit early if user has no tab opened
    if (!tab) return;

    // Hostname to match against
    const hostname = getHostname(tab);

    // List all tabs from the same domain
    const tabs = (await browser.tabs.query({ currentWindow: true }))
        .filter(tab => getHostname(tab) === hostname);

    // Concatenate their URL into a single string, then copy to clipboard
    await navigator.clipboard.writeText(tabs.map(({ url }) => url).join("\n"));

    // Close tabs
    await browser.tabs.remove(tabs.map(({ id }) => id));
});

// Helper function to extract hostname from a tab's URL
const getHostname = ({ url }) => new URL(url).hostname;
