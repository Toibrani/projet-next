type User = {
  id: number;
  nom: string;
  email: string;
};

export default async function UsersPage() {
  const res = await fetch("http://localhost:3000/api/users", {
    cache: "no-store",
  });

  const users: User[] = await res.json();

  return (
    <div>
      <h1>Liste des users</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.nom}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
