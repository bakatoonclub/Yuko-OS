    // v2.425 Shared compact story cards for the top and inline feed ribbons.
    function rwStoryCards(groups) {
      return groups.map(g => {
        const first = g[0], last = g[g.length - 1];
        const u = (state.users || []).find(x => x.id === first.authorId);
        const name = (u && (u.displayName || u.username)) || first.authorName || 'สมาชิก';
        const av = (u && u.avatar) || first.authorAvatar || makeInitialsAvatar(name);
        const cu = state.currentUserId;
        const seen = g.every(st => (st.views || []).some(v => v && v.userId === cu));
        const m = last.media || {};
        const src = m.type !== 'video' ? m.src : (m.poster || m.thumbnail || '');
        const cover = src ? `<img class="rw-story-cover" src="${escapeHtml(src)}" alt="" loading="lazy">` : `<span class="rw-story-text">${escapeHtml(last.text || (last.ov || []).filter(x => x.text).map(x => x.text).join(' ') || (m.type === 'video' ? '▶ วิดีโอ' : 'เรื่องราววันนี้'))}</span>`;
        return `<button type="button" class="rw-story-card ${seen ? 'is-seen' : ''}" data-view-story="${escapeHtml(first.id)}" aria-label="ดูสตอรี่ ${escapeHtml(name)}">${cover}<span class="rw-story-shade"></span><img class="rw-story-avatar" src="${escapeHtml(av)}" alt=""><span class="rw-story-name">${escapeHtml(name)}</span>${g.length > 1 ? `<span class="rw-story-count">${g.length}</span>` : ''}</button>`;
      }).join('');
    }
    function rwSortedStoryGroups() {
      return storyGroups().slice().sort((a,b) => Number(b[b.length-1].createdAt || 0) - Number(a[a.length-1].createdAt || 0));
    }
    function rwInlineStories(index) {
      const groups = rwSortedStoryGroups();
      if (!groups.length) return '';
      const offset = Math.floor((index - 3) / 10) * 4 % groups.length;
      const selected = groups.slice(offset).concat(groups.slice(0,offset)).slice(0,8);
      return `<section class="rw-inline-stories" aria-label="สตอรี่จากชุมชน"><h3>เรื่องราวจากเพื่อน</h3><div class="rw-story-ribbon">${rwStoryCards(selected)}</div></section>`;
    }
    function renderStoriesAndNotes() {
      ensureSocialExtras();
      const box = document.getElementById('storiesNotesCarousel'); if (!box) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const av = (cu && cu.avatar) || makeInitialsAvatar(cu ? cu.displayName || cu.username : 'คุณ');
      const add = `<button type="button" class="rw-story-card rw-story-add" data-story-create aria-label="เพิ่มสตอรี่"><img class="rw-story-cover" src="${escapeHtml(av)}" alt=""><span class="rw-story-shade"></span><span class="rw-story-plus">+</span><span class="rw-story-name">เพิ่มสตอรี่</span></button>`;
      const notes = (state.users || []).filter(u => state.notes[u.id]).map(u => `<button type="button" class="rw-note-card" data-note-reply="${escapeHtml(u.id)}"><img src="${escapeHtml(u.avatar || makeInitialsAvatar(u.displayName || u.username))}" alt=""><span>${escapeHtml(state.notes[u.id].text || '')}</span><small>${escapeHtml(u.displayName || u.username)}</small></button>`).join('');
      const html = add + rwStoryCards(rwSortedStoryGroups()) + notes;
      if (box.__rwSig === html) return;
      box.__rwSig = html;
      const scroll = box.scrollLeft; box.innerHTML = html; box.scrollLeft = scroll;
      box.querySelector('[data-story-create]').addEventListener('click', openStoryEditor);
      box.querySelectorAll('[data-view-story]').forEach(b => b.addEventListener('click', () => openStoryViewer(b.dataset.viewStory)));
      box.querySelectorAll('[data-note-reply]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.noteReply === state.currentUserId) document.getElementById('btnOpenCreateNote')?.click();
        else rwNoteReply(b.dataset.noteReply);
      }));
    }
    function rwFitFeedImages(box) {
      box.querySelectorAll('.rw-feed-photo img').forEach(img => {
        const fit = () => {
          if (!img.naturalWidth || !img.naturalHeight) return;
          const frame = img.closest('.rw-feed-photo');
          frame.classList.toggle('is-portrait', img.naturalHeight > img.naturalWidth);
          frame.classList.toggle('is-landscape', img.naturalWidth >= img.naturalHeight);
        };
        fit();
        img.addEventListener('load', fit, { once: true });
        if (img.decode) img.decode().then(fit).catch(() => {});
      });
    }
