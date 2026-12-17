/** Command palette: opens with Ctrl+K / Cmd+K or the nav button, filters as you type, Enter to go. */

const dialog = document.getElementById('palette') as HTMLDialogElement | null;
const input = document.getElementById('palette-input') as HTMLInputElement | null;
const empty = document.getElementById('palette-empty');
const live = document.getElementById('palette-status');

if (dialog && input && empty && live) {
  const options = Array.from(dialog.querySelectorAll<HTMLElement>('[role="option"]'));
  let active = -1;

  const visible = () => options.filter((option) => !option.hidden);

  const setActive = (index: number) => {
    const shown = visible();
    options.forEach((option) => option.setAttribute('aria-selected', 'false'));
    active = shown.length ? (index + shown.length) % shown.length : -1;
    const current = shown[active];
    if (current) {
      current.setAttribute('aria-selected', 'true');
      current.scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', current.id);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  };

  const filter = () => {
    const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    options.forEach((option) => {
      const text = option.dataset.search ?? '';
      option.hidden = !terms.every((term) => text.includes(term));
    });
    const count = visible().length;
    empty.hidden = count > 0;
    live.textContent = `${count} result${count === 1 ? '' : 's'}`;
    setActive(0);
  };

  const open = () => {
    if (dialog.open) return;
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  };

  const run = async (option: HTMLElement | undefined) => {
    if (!option) return;
    const { href, action } = option.dataset;
    if (href) {
      dialog.close();
      window.location.href = href;
    } else if (action === 'theme') {
      document.getElementById('theme-toggle')?.click();
      live.textContent = 'Colour theme switched';
    } else if (action === 'copy-email') {
      try {
        await navigator.clipboard.writeText(dialog.dataset.email ?? '');
        live.textContent = 'Email address copied';
        dialog.close();
      } catch {
        live.textContent = 'Could not copy. The address is shown in the list.';
      }
    }
  };

  document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey) && !event.altKey) {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }
  });

  document.querySelectorAll('[data-palette-open]').forEach((button) => button.addEventListener('click', open));

  input.addEventListener('input', filter);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      void run(visible()[active]);
    }
  });

  dialog.addEventListener('click', (event) => {
    // A click on the backdrop lands on the dialog element itself.
    if (event.target === dialog) {
      dialog.close();
      return;
    }
    const option = event.target instanceof Element ? event.target.closest<HTMLElement>('[role="option"]') : null;
    if (option) void run(option);
  });

  // Show the Mac shortcut where it applies.
  if (/Mac|iPhone|iPad/.test(navigator.userAgent)) {
    document.querySelectorAll('[data-shortcut]').forEach((kbd) => (kbd.textContent = '⌘K'));
  }
}

export {};
