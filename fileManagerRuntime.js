(function() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.zip';
  input.style.display = 'none';
  document.body.appendChild(input);

  input.addEventListener('change', async (e) => {
    const file = e.target.files;
    if (!file) return;

    const emFS = window.FS || (window.Module && window.Module.FS);
    if (!emFS) {
      alert('Wait for the game to finish loading first!');
      return;
    }

    const modDir = emFS.analyzePath('/savedata').exists ? '/savedata/mods' : '/sonic3air/mods';

    try {
      if (!emFS.analyzePath(modDir).exists) emFS.mkdir(modDir);
      const data = new Uint8Array(await file.arrayBuffer());
      emFS.writeFile(`${modDir}/${file.name}`, data);
      emFS.syncfs(false, (err) => {
        if (err) alert('Failed to save mod: ' + err);
        else alert(`Installed ${file.name}! Refresh the page to enable it in the Mods menu.`);
      });
    } catch (err) {
      alert('Error installing mod: ' + err.message);
    }
    input.value = '';
  });

  // Intercept any call from the game engine to open the file manager
  window.showFileManager = () => input.click();
  window.openFileManager = () => input.click();
  window.openModsDirectory = () => input.click();
})();
