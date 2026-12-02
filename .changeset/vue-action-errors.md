---
"@ui-sdk/vue": patch
---

Report what an action handler rejects with to `onErrorCaptured` and `app.config.errorHandler`, as Vue does for an event's listener: a Button's `@click`, a Close part's or a toast button's `@action`, a menu item's, a command item's or a trigger menu's `@select`, a menu's, a command's or a tree's `@action` and a combobox's `@create`. A Button, a Close part and a toast button report what theirs throws too. A part with an `error` state still holds the error.
