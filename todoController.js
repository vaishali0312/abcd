const supabase = require("./supabase");

exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.userId;

    const { error } = await supabase
      .from("todos")
      .insert([{ title, userId }]);

    if (error)
      return res.status(400).json({ error: error.message });

    res.status(201).json({ message: "Todo created" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getTodos = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data } = await supabase
      .from("todos")
      .select("*")
      .eq("userId", userId);

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const { data } = await supabase
      .from("todos")
      .select("*")
      .eq("id", id)
      .eq("userId", userId);

    if (!data || data.length === 0)
      return res.status(403).json({ error: "Not allowed" });

    await supabase
      .from("todos")
      .update(req.body)
      .eq("id", id);

    res.json({ message: "Updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const { data } = await supabase
      .from("todos")
      .select("*")
      .eq("id", id)
      .eq("userId", userId);

    if (!data || data.length === 0)
      return res.status(403).json({ error: "Not allowed" });

    await supabase
      .from("todos")
      .delete()
      .eq("id", id);

    res.json({ message: "Deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
