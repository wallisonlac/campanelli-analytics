import { todos, urlMun } from "../../../lib/municipios";
export function GET() {
  return new Response(JSON.stringify(todos.map((m) => [m.nome, m.uf, urlMun(m)])), { headers: { "Content-Type": "application/json" } });
}
