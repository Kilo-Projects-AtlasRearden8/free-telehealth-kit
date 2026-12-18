/* Telehealth Visit Kit — kit.js
   Asdale Dynamics, LLC. Education only, not medical advice. */

(function () {
  "use strict";

  var printBtn = document.getElementById("print-kit");

  if (printBtn) {
    printBtn.addEventListener("click", function (event) {
      event.preventDefault();
      window.print();
    });
  }
})();
