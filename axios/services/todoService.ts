import { Todo } from "@/models/Todo";
import axios from "axios";

const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

export async function getTodos(): Promise<Todo[]> {
  const response = await axios.get<Todo[]>(TODOS_URL);
  return response.data;
}