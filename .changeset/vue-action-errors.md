---
"@ui-sdk/vue": patch
---

Report what an action handler throws or rejects with to `onErrorCaptured` and `app.config.errorHandler`, as Vue does for an event's listener: a Button's `@click`, a Close part's or a toast button's `@action`, a menu's, a command's or a trigger menu's `@select` and `@action`, a tree's `@action` and a combobox's `@create`. The part still holds the error in its state.
