"use server";

type NewUser = {
  nom: string;
  email: string;
};

export async function addUser(data: NewUser) {
  // Appel vers l'API interne
  await fetch("http://localhost:3000/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
