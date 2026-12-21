# 13 Rollback instructions

The redesign is uncommitted. To discard it entirely and return to the last commit (`498ab105`):

```
git checkout -- index.html styles.css
```

`index.html-E` was deleted. It was an out-of-date copy that was never committed, so it cannot be restored from Git, and nothing depends on it.

If the redesign has been committed later, revert that commit with `git revert <commit>` rather than resetting history.

The `docs/redesign/` folder is untracked. Delete it with `rm -rf docs/redesign` if you don't want it kept.
