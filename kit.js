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

    // Hide the print button on the printed page so it does not appear on paper.
    var style = document.createElement("style");
    style.textContent = "@media print { #print-kit { display: none; } }";
    document.head.appendChild(style);
  }
})();
