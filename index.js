const express = require("express");
const app = express();
app.use(express.json());

// Replace with your details
const FULL_NAME = "vardhan_rajkumar"; 
const DOB = "03072005"; 
const EMAIL = "vardhan.22bce20318@vitapstudent.ac.in";
const ROLL_NUMBER = "22BCE20318";

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data;
    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, error: "Invalid input" });
    }

    let odd = [];
    let even = [];
    let alphabets = [];
    let specialChars = [];
    let sum = 0;

    data.forEach(item => {
      if (/^\d+$/.test(item)) { 
        // number
        let num = parseInt(item, 10);
        if (num % 2 === 0) even.push(item);
        else odd.push(item);
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        specialChars.push(item);
      }
    });

    // Build concat string (reverse + alternating caps)
    let concatString = alphabets
      .join("")
      .split("")
      .reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    res.json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: odd,
      even_numbers: even,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(),
      concat_string: concatString
    });
  } catch (err) {
    res.status(500).json({ is_success: false, error: err.message });
  }
});

// Local test
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
