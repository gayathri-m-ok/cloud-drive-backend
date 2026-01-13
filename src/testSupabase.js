require("dotenv").config();  
const supabase = require("./config/supabase");

async function testConnection() {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .limit(1);

  if (error) {
    console.error("Supabase Error:", error.message);
  } else {
    console.log("Supabase connected ✅", data);
  }
}

testConnection();
