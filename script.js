  function searchFAQ() {
    let info=document.createElement("h1");
    info.textContent="No results found";
    document.getElementById("results").appendChild(info);
  }
  document.getElementById("contact").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for reaching out");
    document.getElementById("contact").reset();
    });
