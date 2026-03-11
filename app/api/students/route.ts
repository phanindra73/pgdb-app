import pool from "@/lib/db";


// READ
export async function GET() {

  const result = await pool.query(
    "SELECT * FROM students ORDER BY id"
  );

  return Response.json(result.rows);
}


// INSERT
export async function POST(request: Request) {

  const body = await request.json();

  const { name, course } = body;

  const result = await pool.query(
    "INSERT INTO students(name,course) VALUES($1,$2) RETURNING *",
    [name, course]
  );

  return Response.json(result.rows[0]);
}


// UPDATE
export async function PUT(request: Request) {

  const body = await request.json();

  const { id, name, course } = body;

  const result = await pool.query(
    "UPDATE students SET name=$1, course=$2 WHERE id=$3 RETURNING *",
    [name, course, id]
  );

  return Response.json(result.rows[0]);
}


// DELETE
export async function DELETE(request: Request) {

  const body = await request.json();

  const { id } = body;

  await pool.query(
    "DELETE FROM students WHERE id=$1",
    [id]
  );

  return Response.json({ message: "Student deleted" });
}