
const users = [
  { id: 1, nom: "Alice", email: "alice@example.com" },
  { id: 2, nom: "Bob", email: "bob@example.com" },
  { id: 3, nom: "Charlie", email: "charlie@example.com" }
];

export async function GET() {
  return Response.json(users);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const newUser = {
      id: users.length + 1,
      nom: body.nom,
      email: body.email,
    };

    users.push(newUser);

    return new Response(JSON.stringify(newUser), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response("Bad Request", { status: 400 });
  }
}
