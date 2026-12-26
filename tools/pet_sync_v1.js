/* pet_sync_v1.js — Ensure purchased/equipped pet ID is the single source of truth
   Stores active pet ID and provides consistent model lookup across worlds.
*/
(function () {
  if (window.rwPetSync) return;
  var KEY = 'rw_active_pet_id';
  function getActiveId() {
    try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; }
  }
  function setActiveId(id) {
    try { localStorage.setItem(KEY, String(id || '')); } catch (e) {}
    window.dispatchEvent(new CustomEvent('rwpetchange', { detail: id }));
  }
  function getModel() {
    var id = getActiveId();
    // Fallback to default if none
    return id || 'default';
  }
  // Hook into existing pet state if available
  function hook() {
    if (window.rwPet && window.rwPet.setWear) {
      var orig = window.rwPet.setWear;
      window.rwPet.setWear = function (slot, id) {
        orig.apply(this, arguments);
        if (slot === 'pet' || slot === 'model') setActiveId(id);
      };
    }
  }
  setTimeout(hook, 1000);
  window.rwPetSync = {
    getId: getActiveId,
    setId: setActiveId,
    getModel: getModel
  };
  console.log('[pet_sync_v1] ready, active=' + getActiveId());
})();
