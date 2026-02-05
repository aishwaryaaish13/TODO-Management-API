import { supabase } from "../config/supabase.js";

export const createTodo = async (req, res) => {
  const { title } = req.body;

  const { data, error } = await supabase
    .from("todos")
    .insert([{ title, userid: req.user.userId }])
    .select();

  if (error) return res.status(400).json({ error });

  res.status(201).json(data[0]);
};

export const getTodos = async (req, res) => {
  const { data, error } = await supabase
    .from("todos")
    .select("*")
    .eq("userid", req.user.userId);

  if (error) return res.status(400).json({ error });

  res.json(data);
};

export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("userid", req.user.userId)
    .single();

  if (!data) return res.status(403).json({ message: "Not allowed" });

  const { error } = await supabase
    .from("todos")
    .update({ title, completed })
    .eq("id", id);

  if (error) return res.status(400).json({ error });

  res.json({ message: "Updated" });
};

export const deleteTodo = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("todos")
    .delete()
    .eq("id", id)
    .eq("userid", req.user.userId);

  if (error) return res.status(400).json({ error });

  res.json({ message: "Deleted" });
};
