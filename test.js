fetch("http://localhost:3000/api/add-user", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Anna", email: "anna@mail.com" })
})
.then(response => response.json())
.then(data => console.log("Utilisateur ajouté :", data))
.catch(err => console.error("Erreur :", err));
