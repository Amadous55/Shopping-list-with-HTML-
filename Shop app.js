 function addItem() {
      const value = input.value.trim();
      if (!value) return;
      list.appendChild(makeItem(value));
      input.value = '';
      input.focus();
    }

    addBtn.addEventListener('click', addItem);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addItem();
    });

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;

      const li = btn.closest('li');
      const action = btn.dataset.action;

      if (action === 'remove') {
        li.remove();
      } else if (action === 'edit') {
        const span = li.querySelector('.item-text');
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = span.textContent;
        li.replaceChild(editInput, span);

        btn.textContent = 'Save';
        btn.dataset.action = 'save';
        editInput.focus();
        editInput.select();
      } else if (action === 'save') {
        const editInput = li.querySelector('input[type="text"]');
        const span = document.createElement('span');
        span.className = 'item-text';
        span.textContent = editInput.value.trim() || '(empty)';
        li.replaceChild(span, editInput);

        btn.textContent = 'Edit';
        btn.dataset.action = 'edit';
      }
    });
