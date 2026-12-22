# Workflow Studio

An interactive, bilingual example of agent workflow dependencies, review decisions, and downloadable receipts. Everything is synthetic. The buttons advance examples, not real agents or integrations. The steps do not perform SEO checks, send Telegram messages, inspect uploads, or publish anything.

Choose one of four examples: SEO publishing review, Telegram onboarding, CSV quality review, or design QA. When a step depends on other steps, the board names its missing prerequisites. Reviewers can approve or request changes; the latter keeps the next step locked until rework is resubmitted and approved. Receipts record actions and step states without personal information.

The Arabic switch preserves the active run and sets right-to-left direction. Each example keeps its own run in the current browser tab. A page reload clears in-memory state. There is no server, login, form submission, or analytics.

## Run and test

Open `index.html` directly or serve the folder as static files. For browser checks, manually install `playwright-core` and use Chrome or Chromium:

```sh
npm install --no-save playwright-core
CHROMIUM_PATH=/path/to/chromium node studio.test.cjs
```

Set `SCREENSHOT_DIR` to an existing directory to save trial images. Set `STUDIO_URL` to the deployed page to replay the same scenarios on a host. Only the page origin is allowed in the browser test.
