# 🚀 Getting Started

This is the fastest way to install and test **My HTTP Shortcuts** locally.

## Step 1 · Build the extension

From repo root:

```bash
make install
make build
```

## Step 2 · Load in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select `dist/`

## Step 3 · Try a shortcut

1. Open extension **Options**
2. Create a shortcut (name, method, URL, optional headers/body/scripts)
3. Select some text on a webpage
4. Open popup and run the shortcut
5. Inspect response, copy result, and review history

## Iteration loop (fast reload)

When you update code, run:

```bash
make refresh-extension
```

This rebuilds `dist/` and opens `chrome://extensions`. Click **Reload** on **My HTTP Shortcuts** and verify the toolbar icon shows the yellow bolt on teal background.

## Step 4 · Use the context menu

1. In options, set a **default context shortcut**
2. Select text on any page
3. Right-click and run from context menu

## Step 5 · Validate locally

```bash
make validate-local
```

## Step 6 · Run manual smoke checks

Follow the [extension smoke test](runbooks/extension-smoke-test.md) for a complete end-to-end checklist.
