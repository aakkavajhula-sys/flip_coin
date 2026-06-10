// Passcode feature for Coin Flip Game
// Locks the game behind a simple passcode screen.
//
// Usage:
// 1. Add this script tag before </body> in index.html:
//    <script src="passcode.js"></script>
// 2. Wrap the game's main content in a container with id="game-container"
//    (or adjust GAME_CONTAINER_ID below).
// 3. Set the correct passcode below.

(function () {
  const PASSCODE = '1234';            // change this to your desired code
  const GAME_CONTAINER_ID = 'game-container';

  document.addEventListener('DOMContentLoaded', () => {
    const game = document.getElementById(GAME_CONTAINER_ID);
    if (!game) {
      console.warn(`passcode.js: element #${GAME_CONTAINER_ID} not found`);
      return;
    }

    // Hide game until unlocked
    game.style.display = 'none';

    // Build lock screen
    const overlay = document.createElement('div');
    overlay.id = 'passcode-overlay';
    overlay.style.cssText = `
      position: fixed; inset: 0;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      background: linear-gradient(135deg, #1f2937, #111827);
      color: #fff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      z-index: 1000; gap: 16px; text-align: center; padding: 20px;
    `;

    overlay.innerHTML = `
      <h2 style="margin:0;">🔒 Enter Passcode</h2>
      <input id="passcode-input" type="password" inputmode="numeric"
        placeholder="Passcode"
        style="padding:10px 14px; font-size:1.1rem; border-radius:8px; border:none; text-align:center; width:160px;">
      <button id="passcode-submit"
        style="padding:10px 24px; font-size:1rem; font-weight:600; border:none; border-radius:8px; background:#f4c542; color:#3a2a00; cursor:pointer;">
        Unlock
      </button>
      <p id="passcode-error" style="color:#f87171; min-height:1.2em; margin:0;"></p>
    `;

    document.body.appendChild(overlay);

    const input = overlay.querySelector('#passcode-input');
    const submit = overlay.querySelector('#passcode-submit');
    const error = overlay.querySelector('#passcode-error');

    function tryUnlock() {
      if (input.value === PASSCODE) {
        overlay.remove();
        game.style.display = '';
      } else {
        error.textContent = 'Incorrect passcode. Try again.';
        input.value = '';
        input.focus();
      }
    }

    submit.addEventListener('click', tryUnlock);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') tryUnlock();
    });

    input.focus();
  });
})();