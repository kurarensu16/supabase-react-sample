import { supabase } from "./supabaseClient"

export async function fetchTodos() {
  const { data, error } = await supabase.from("todos").select()
  if (error) throw error
  return data
}

export async function addTodo(task) {
  const { error } = await supabase.from("todos").insert([{ task }])
  if (error) throw error
}
