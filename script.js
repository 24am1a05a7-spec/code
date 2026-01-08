document.getElementById("idForm").addEventListener("submit", function(e) {
  e.preventDefault();

  document.getElementById("cardName").innerText =
    document.getElementById("name").value;

  document.getElementById("cardRoll").innerText =
    document.getElementById("roll").value;

  document.getElementById("cardDept").innerText =
    document.getElementById("dept").value;

  const photo = document.getElementById("photo").files[0];
  const reader = new FileReader();

  reader.onload = function() {
    document.getElementById("cardPhoto").src = reader.result;
  };
  reader.readAsDataURL(photo);

  document.getElementById("idCard").style.display = "block";
});