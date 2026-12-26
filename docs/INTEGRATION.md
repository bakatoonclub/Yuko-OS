# Integration Instructions — adaptive_perf_v1.js

## Where to add in index.html

Search for this line (around the graphics section):

```html
  <script id="rwGfxJs">
```

**Insert the following line immediately AFTER the closing `</script>` of the rwGfxJs block** (or any nearby major script block before the 3D world starts):

```html
<script src="tools/adaptive_perf_v1.js"></script>
```

## Example location
After the rwGfxJs script ends, before the next large script or world initialization.

## After adding
- Commit and push
- Create PR to main
- Test by entering a 3D world and checking console for `[adaptive_perf_v1] started`

---
*Prepared by Grok (Yuko)*