const STORAGE_KEY = "lastActiveTabByWindow";

async function getState() {
  const data = await chrome.storage.session.get(STORAGE_KEY);
  return data[STORAGE_KEY] || {};
}

async function setState(state) {
  await chrome.storage.session.set({ [STORAGE_KEY]: state });
}

chrome.tabs.onActivated.addListener(async ({ tabId, windowId }) => {
  const state = await getState();
  const s = state[windowId] || {};

  if (s.current === tabId) return;

  state[windowId] = {
    current: tabId,
    previous: s.current || null
  };

  await setState(state);
});

chrome.tabs.onRemoved.addListener(async (tabId, { windowId }) => {
  const state = await getState();
  const s = state[windowId];

  if (!s) return;

  if (s.current === tabId) s.current = null;
  if (s.previous === tabId) s.previous = null;

  state[windowId] = s;
  await setState(state);
});

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "toggle-last-tab") return;

  const [activeTab] = await chrome.tabs.query({
    active: true,
    lastFocusedWindow: true
  });

  if (!activeTab) return;

  const windowId = activeTab.windowId;
  const state = await getState();
  const s = state[windowId];

  if (!s || !s.previous) return;

  try {
    await chrome.tabs.update(s.previous, { active: true });
  } catch (e) {
    // 上一个 tab 可能已经被关闭
    s.previous = null;
    state[windowId] = s;
    await setState(state);
  }
});