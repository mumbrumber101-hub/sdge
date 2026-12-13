/* R. A. Lafferty, unpublished work cards. Only verified completion IDs are eligible. */
(() => {
  'use strict';
  if (document.getElementById('ral-card-viewer')) return;
  const base = document.currentScript.src;
  const cards = new Map(Object.entries({
  "story-041": {"title": "I Don’t Like You", "image": "story-041-i-dont-like-you.png", "photo": 39, "slot": "2R"},
  "story-042": {"title": "Johnny Crookedhouse", "image": "story-042-johnny-crookedhouse.png", "photo": 39, "slot": "1R"},
  "story-043": {"title": "Milly", "image": "story-043-milly.png", "photo": 43, "slot": "4R", "cropped": true},
  "story-048": {"title": "Live It Again", "image": "story-048-live-it-again.png", "photo": 39, "slot": "4L", "cropped": true},
  "story-049": {"title": "The Vanquished", "image": "story-049-the-vanquished.png", "photo": 41, "slot": "1R"},
  "story-050": {"title": "Bridlegoose", "image": "story-050-bridlegoose.png", "photo": 41, "slot": "2L"},
  "story-057": {"title": "Handful of Fire", "image": "story-057-handful-of-fire.png", "photo": 41, "slot": "1L"},
  "story-053": {"title": "Get Off the World", "image": "story-053-get-off-the-world.png", "photo": 39, "slot": "2L", "cropped": true},
  "story-055": {"title": "Girl of the Month", "image": "story-055-girl-of-the-month.png", "photo": 41, "slot": "2R"},
  "story-056": {"title": "Pamponia", "image": "story-056-pamponia.png", "photo": 41, "slot": "3L"},
  "story-058": {"title": "Chombo", "image": "story-058-chombo.png", "photo": 41, "slot": "3R"},
  "story-059": {"title": "L’Avare", "image": "story-059-lavare.png", "photo": 41, "slot": "4L"},
  "story-060": {"title": "Three for a Quarrel", "image": "story-060-three-for-a-quarrel.png", "photo": 41, "slot": "4R", "cropped": true},
  "story-061": {"title": "Panic Flight", "image": "story-061-panic-flight.png", "photo": 39, "slot": "4R"},
  "story-064": {"title": "Great Green Goat", "image": "story-064-great-green-goat.png", "photo": 43, "slot": "1L"},
  "story-066": {"title": "Red Headed Future", "image": "story-066-red-headed-future.png", "photo": 43, "slot": "2L"},
  "story-070": {"title": "Communion of Saints", "image": "story-070-communion-of-saints.png", "photo": 43, "slot": "1R", "cropped": true},
  "story-076": {"title": "Thousand Dollar Melon", "image": "story-076-thousand-dollar-melon.png", "photo": 43, "slot": "2R"},
  "story-074": {"title": "Snake Cabin", "image": "story-074-snake-cabin.png", "photo": 43, "slot": "3L"},
  "story-087": {"title": "One Minute Before", "image": "story-087-one-minute-before.png", "photo": 43, "slot": "3R"},
  "story-102": {"title": "Other Kind of Animal", "image": "story-102-other-kind-of-animal.png", "photo": 43, "slot": "4L", "cropped": true},
  "story-103": {"title": "End of the Line", "image": "story-103-end-of-the-line.png", "photo": 39, "slot": "3L", "cropped": true},
  "story-110": {"title": "Three Men in the Morning", "image": "story-110-three-men-in-the-morning.png", "photo": 39, "slot": "3R"},
  "novel-004": {"title": "Esteban", "image": "novel-004-esteban.png", "photo": 33, "slot": "2R"},
  "story-116": {"title": "Vestige", "image": "story-116-vestige.png", "photo": 35, "slot": "4L"},
  "story-118": {"title": "Last Laugh", "image": "story-118-last-laugh.png", "photo": 35, "slot": "3L"},
  "novel-013": {"title": "Mantis", "image": "novel-013-mantis.png", "photo": 33, "slot": "4R"},
  "story-193": {"title": "Sex and Sorcery", "image": "story-193-sex-and-sorcery.png", "photo": 47, "slot": "3R"},
  "novel-018": {"title": "Iron Tongue of Midnight", "image": "novel-018-iron-tongue-of-midnight.png", "photo": 35, "slot": "2L"},
  "novel-020": {"title": "When All the World Was Young", "image": "novel-020-when-all-the-world-was-young.png", "photo": 35, "slot": "1R"},
  "story-234": {"title": "Out of the Molasses Trap", "image": "story-234-out-of-the-molasses-trap.png", "photo": 39, "slot": "1L"},
  "story-236": {"title": "Dig a Crooked Hole", "image": "story-236-dig-a-crooked-hole.png", "photo": 37, "slot": "3R"},
  "novel-024": {"title": "Dark Shine", "image": "novel-024-dark-shine.png", "photo": 35, "slot": "2R"},
  "story-240": {"title": "Ahoy the Whale", "image": "story-240-ahoy-the-whale.png", "photo": 37, "slot": "4L"},
  "novel-026": {"title": "In a Green Tree, Part 2: Grasshoppers & Wild Honey", "image": "novel-026-grasshoppers-wild-honey.png", "photo": 45, "slot": "2R"},
  "novel-027": {"title": "In a Green Tree, Part 3: Deep Scars of the Thunder", "image": "novel-027-deep-scars-of-the-thunder.png", "photo": 45, "slot": "3L"},
  "novel-028": {"title": "In a Green Tree, Part 4: Incidents of Travel in Flatland", "image": "novel-028-incidents-of-travel-in-flatland.png", "photo": 45, "slot": "3R"},
  "novel-029": {"title": "Fair Hills of Ocean, Oh!", "image": "novel-029-fair-hills-of-ocean-oh.png", "photo": 35, "slot": "1L"},
  "novel-034": {"title": "Sardinian Summer", "image": "novel-034-sardinian-summer.png", "photo": 33, "slot": "3L"},
  "novel-035": {"title": "First and Last Island", "image": "novel-035-first-and-last-island.png", "photo": 33, "slot": "3R"}
  }));
  const style = document.createElement('style');
  style.textContent = `
    button.ral-open {
      background:none; color:#356269; border:0; padding:4px 0; margin:0; cursor:pointer;
      font:inherit; font-size:max(13px,1em); line-height:1.4; text-transform:none; letter-spacing:normal;
      text-decoration:underline; text-underline-offset:3px; min-height:28px; scroll-margin-top:clamp(90px,32vh,240px);
    }
    button.ral-open:hover {color:var(--ink)}
    button.ral-open:focus-visible, #ral-card-viewer :focus-visible {outline:2px solid #356269;outline-offset:2px}
    html:has(#ral-card-viewer[open]) {overflow:hidden}
    #ral-card-viewer {
      position:fixed; inset:0; margin:auto; background:white; color:var(--ink); padding:0;
      width:min(965px,95vw); max-width:96vw; max-height:94vh; max-height:94dvh;
      border:1px solid var(--line2); box-shadow:var(--shadow); overscroll-behavior:contain;
    }
    #ral-card-viewer::backdrop {background:rgba(18,28,24,.68)}
    #ral-card-viewer .ral-bar {padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex:none}
    #ral-card-viewer h2 {color:var(--ink);font:400 clamp(21px,3vw,32px)/1.1 var(--serif);letter-spacing:-.015em;margin:0;overflow-wrap:anywhere}
    #ral-card-viewer .ral-bar,#ral-card-viewer .ral-credit {background:var(--paper)}
    #ral-card-viewer .ral-location,#ral-card-viewer .ral-credit,#ral-card-viewer .ral-message {
      color:var(--muted);font:13px/1.45 var(--sans);letter-spacing:0;text-transform:none;text-align:left;margin:0;
    }
    #ral-card-viewer .ral-location {color:#356269;margin-top:5px}
    #ral-card-viewer .ral-controls {display:flex;gap:8px}
    #ral-card-viewer button {background:white;color:#356269;font:500 14px/1 var(--sans);min-width:42px;height:42px;padding:5px 11px;border:1px solid var(--line2);border-radius:2px;cursor:pointer}
    #ral-card-viewer .ral-close {font:26px/1 Arial,sans-serif;padding:0}
    #ral-card-viewer .ral-credit {padding:11px 20px;flex:none}
    #ral-card-viewer .ral-stage {border-block:1px solid var(--line);overflow:auto;overscroll-behavior:contain;min-height:100px;touch-action:pan-x pan-y pinch-zoom}
    #ral-card-viewer img {display:block;margin:0 auto;width:100%;height:auto;max-width:none;max-height:64vh;max-height:64dvh;object-fit:contain;cursor:zoom-in}
    #ral-card-viewer .expanded img {width:max(1150px,185%);max-height:none;cursor:zoom-out}
    #ral-card-viewer .ral-message {padding:24px}
    #ral-card-viewer [hidden] {display:none!important}
    @media(max-width:610px) {
      #ral-card-viewer .ral-bar {padding:12px;gap:8px}
      #ral-card-viewer .ral-location,#ral-card-viewer .ral-credit {font-size:12px}
      #ral-card-viewer .ral-credit {padding:10px 12px}
      #ral-card-viewer .ral-controls {gap:5px}
      #ral-card-viewer button {font-size:13px;padding:5px 8px}
    }
    @media print {button.ral-open{color:inherit;text-decoration:none}#ral-card-viewer{display:none}}
  `;
  document.head.append(style);
  const dialog = document.createElement('dialog');
  dialog.id = 'ral-card-viewer';
  dialog.setAttribute('aria-labelledby','ral-card-title');
  dialog.setAttribute('aria-describedby','ral-card-credit');
  dialog.innerHTML = `
    <div class="ral-bar">
      <div><h2 id="ral-card-title"></h2><p class="ral-location"></p></div>
      <div class="ral-controls">
        <button type="button" class="ral-zoom" aria-pressed="false">Enlarge</button>
        <button type="button" class="ral-close" aria-label="Close card" autofocus>×</button>
      </div>
    </div>
    <div class="ral-stage" role="region" tabindex="0" aria-label="Card image">
      <p class="ral-message" role="status"></p>
    </div>
    <p class="ral-credit" id="ral-card-credit">R. A. Lafferty papers, 1979-002, series 2, box 25. Special Collections, McFarlin Library, University of Tulsa. Monochrome reproduction.<span></span></p>`;
  document.body.append(dialog);
  const get = selector => dialog.querySelector(selector);
  const stage = get('.ral-stage'), zoom = get('.ral-zoom'), message = get('.ral-message');
  let image, opener;
  function enlarge(active) {
    stage.classList.toggle('expanded',active);
    zoom.textContent = active ? 'Fit' : 'Enlarge';
    zoom.setAttribute('aria-pressed',String(active));
    stage.scrollTop = stage.scrollLeft = 0;
  }
  function show(button, card) {
    opener = button;
    image?.remove();
    const img = image = new Image();
    const place = 'Photograph ' + card.photo + ' · Row ' + card.slot[0] + ', ' + (card.slot[1] === 'L' ? 'left' : 'right');
    get('h2').textContent = card.title;
    get('.ral-location').textContent = place;
    get('.ral-credit span').textContent = card.cropped ? ' Part of the card is outside the frame or obscured.' : '';
    enlarge(false);
    zoom.disabled = true;
    message.textContent = 'Loading card…';
    message.hidden = false;
    img.alt = 'R. A. Lafferty’s work card for ' + card.title + '. ' + place + '.';
    img.hidden = true;
    img.onload = () => {
      if (image !== img) return;
      message.hidden = true;
      img.hidden = false;
      zoom.disabled = false;
    };
    img.onerror = () => {
      if (image !== img) return;
      message.textContent = 'This image could not be loaded. Close the card and try again.';
      img.remove();
    };
    img.onclick = () => zoom.click();
    stage.append(img);
    img.src = new URL(card.image,base).href;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    get('.ral-close').focus({preventScroll:true});
  }
  zoom.onclick = () => enlarge(!stage.classList.contains('expanded'));
  get('.ral-close').onclick = () => dialog.close();
  dialog.addEventListener('click',event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close',() => {
    if (dialog.open) return;
    image?.remove();
    image = null;
    if (opener?.isConnected) opener.focus({preventScroll:true});
    opener = null;
  });
  window.addEventListener('hashchange',() => { if (dialog.open) dialog.close(); });
  window.addEventListener('popstate',() => { if (dialog.open) dialog.close(); });

  // The narrow layout moves the expanded panel into the original work row.
  function linkStatus(label) {
    if (label.childElementCount || label.textContent.trim() !== 'Unpublished') return;
    const row = label.closest('[data-completion-id]') || label.closest('tr.work-panel-row')?.previousElementSibling;
    const id = row?.dataset.completionId;
    const card = cards.get(id);
    if (!card) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ral-open';
    button.textContent = 'Unpublished';
    button.setAttribute('aria-label','Unpublished · View the work card for ' + card.title);
    button.setAttribute('aria-haspopup','dialog');
    button.title = 'View work card';
    button.onclick = event => { event.stopPropagation(); show(button,card); };
    label.replaceChildren(button);
  }
  // Observe only the two lists Canon rebuilds when the reader filters or expands a work.
  function watch(root, selector) {
    if (!root) return;
    const refresh = () => root.querySelectorAll(selector).forEach(linkStatus);
    new MutationObserver(refresh).observe(root,{childList:true,subtree:true});
    refresh();
  }
  watch(document.getElementById('catalog-body'),'tr[data-completion-id] > td > .subline, .work-panel .card-publication');
  watch(document.getElementById('completion-list'),'.completion-entry .completion-status.unpublished');
})();
