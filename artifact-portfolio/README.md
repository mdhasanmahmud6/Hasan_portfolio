# Hasan Mahmud, motion designer portfolio

- `index.html` is the full published site (single file).
- `source/` holds the editable parts. Rebuild with:
  `cat source/head_style.html source/add.css; echo '</style><script>'; cat source/site-data.js; echo '</script>'; cat source/body.html source/pet.html source/admin.html source/studio.html > index.html`
- Content lives in `source/site-data.js` (`window.SITE`).
