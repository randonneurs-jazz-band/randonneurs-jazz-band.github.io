(function(){
  // Increased-frequency star animation
  // Spawns multiple clones of the existing #hosi element and animates each independently.
  const STAR_COUNT = 100; // ~100x more stars
  const FRAME_DELAY = 110; // ms per frame (keeps original movement smoothness)
  const HORIZONTAL_STEP = 20; // how much x decreases per frame

  function flyStarEl(el, x, y){
    x -= HORIZONTAL_STEP;
    y = (1 + y * 1.17);
    if (x < -50) {
      // reset off-screen to the right with randomized height
      x = Math.random() * (window.innerWidth) + window.innerWidth;
      y = Math.random() * (window.innerHeight * 0.6);
    }
    el.style.left = x + 'px';
    el.style.top = (y - 22) + 'px';
    setTimeout(function(){ flyStarEl(el, x, y); }, FRAME_DELAY);
  }

  window.start_flyStar = function() {
    var template = document.getElementById('hosi');
    if (!template) return;

    // Hide the original template element (we'll use clones)
    template.style.display = 'none';

    for (var i = 0; i < STAR_COUNT; i++) {
      var clone = template.cloneNode(true);
      clone.id = 'hosi_clone_' + i;
      clone.style.position = 'absolute';
      // Random start position (spread across the viewport)
      var startX = Math.random() * window.innerWidth;
      var startY = Math.random() * (window.innerHeight * 0.5);
      clone.style.left = startX + 'px';
      clone.style.top = startY + 'px';
      document.body.appendChild(clone);

      // Stagger the initial start so they don't all start at once
      (function(el, x, y){
        var delay = Math.random() * 2000; // up to 2s stagger
        setTimeout(function(){ flyStarEl(el, x, y); }, delay);
      })(clone, startX, startY);
    }
  };
})();