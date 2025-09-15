// ===== Custom Modal Function =====
function showModal(title, message, buttons = []) {
  let modal = document.getElementById("customModal");
  let modalTitle = document.getElementById("modalTitle");
  let modalMessage = document.getElementById("modalMessage");
  let modalButtons = document.getElementById("modalButtons");

  modalTitle.textContent = title;
  modalMessage.textContent = message;

  // Clear old buttons
  modalButtons.innerHTML = "";

  buttons.forEach(btn => {
    let button = document.createElement("button");
    button.textContent = btn.text;
    button.className = btn.class;
    button.onclick = () => {
      btn.action();
      modal.style.display = "none";
    };
    modalButtons.appendChild(button);
  });

  modal.style.display = "block";

  // Close with X
  document.querySelector(".close").onclick = () => modal.style.display = "none";
  window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };
}

// ===== Form Handling =====
document.getElementById("patientForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let age = document.getElementById("age").value;
  let disease = document.getElementById("disease").value;

  if (age <= 0 || age > 120) {
    showModal("Invalid Age", "⚠️ Please enter a valid age between 1 and 120.", [
      { text: "OK", class: "btn-primary", action: () => {} }
    ]);
    return;
  }

  showModal("Confirm Registration", `Do you want to register ${name}?`, [
    { text: "Yes", class: "btn-primary", action: () => {
        let table = document.getElementById("patientTable").getElementsByTagName("tbody")[0];
        let newRow = table.insertRow();

        newRow.insertCell(0).textContent = name;
        newRow.insertCell(1).textContent = email;
        newRow.insertCell(2).textContent = phone;
        newRow.insertCell(3).textContent = age;
        newRow.insertCell(4).textContent = disease;

        // Delete button
        let deleteCell = newRow.insertCell(5);
        let delBtn = document.createElement("button");
        delBtn.textContent = "❌ Delete";
        delBtn.classList.add("btn-danger");
        deleteCell.appendChild(delBtn);

        delBtn.addEventListener("click", function() {
          showModal("Delete Patient", `Are you sure you want to delete ${name}?`, [
            { text: "Yes, Delete", class: "btn-danger", action: () => {
                table.deleteRow(newRow.rowIndex - 1);
              }},
            { text: "Cancel", class: "btn-secondary", action: () => {} }
          ]);
        });

        showModal("Success", `✅ ${name} has been registered successfully!`, [
          { text: "OK", class: "btn-primary", action: () => {} }
        ]);

        document.getElementById("patientForm").reset();
    }},
    { text: "Cancel", class: "btn-secondary", action: () => {} }
  ]);
});
