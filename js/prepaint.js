(function () {
  try {
    var onboarded = localStorage.getItem('gt_onboarded') === '1' ||
      !!(localStorage.getItem('gt_state_v1') || localStorage.getItem('gt_p') || localStorage.getItem('gt_e') || localStorage.getItem('gt_i') || localStorage.getItem('gt_t'));
    if (onboarded) {
      document.documentElement.classList.add('mn-onboarded');
      if (localStorage.getItem('mn_app_pin_v1')) {
        document.documentElement.classList.add('mn-pin-locked');
      }
    }
  } catch (e) { /* ignore blocked storage */ }
})();
