"use client";

import { useState } from "react";

export default function AddUserPage() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // envoi vers l'API POST (étape 9)
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, email }),
    });

    // reset simple
    setNom("");
    setEmail("");
    alert("Utilisateur ajouté !");
  }

  return (
    <div>
      <h1>Ajouter un utilisateur</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}
