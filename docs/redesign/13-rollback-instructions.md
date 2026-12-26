# 13 Rollback instructions

The redesign is uncommitted. To discard it entirely and return to the last commit (`498ab105`):

```
git checkout -- index.html styles.css
```

`index.html-E` was deleted. It was an out-of-date copy that was never committed, so it cannot be restored from Git, and nothing depends on it.

If the redesign has been committed later, revert that commit with `git revert <commit>` rather than resetting history.

The `docs/redesign/` folder is untracked. Delete it with `rm -rf docs/redesign` if you don't want it kept.

## Round: Editorial Paper applied (2026-12-25)

Nothing is committed. To revert this round, restore these files from the last commit:
`app/theme.js`, `app/components/Shell.js`, `app/components/Hero.js`, `app/components/About.js`, `app/components/ui.js`, `app/index.js`.
Remove the three new font files `app/assets/fonts/PlusJakartaSans-Bold.woff2`, `PlusJakartaSans-ExtraBold.woff2` and `Inter-Regular.woff2` if the old fonts are restored. Rebuild with `npm run build:web`.
