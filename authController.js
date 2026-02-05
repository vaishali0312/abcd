const supabase = require("./supabase");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const { error } = await supabase
      .from("users")
      .insert([{ name, email, password: hash }]);

    if (error)
      return res.status(400).json({ error: error.message });

    res.status(201).json({ message: "Signup successful" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data } = await supabase
      .from("users")
      .select("*")
      .eq("email", email);
