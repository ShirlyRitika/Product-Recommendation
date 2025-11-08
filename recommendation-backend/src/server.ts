import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();
const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const products = [
  { id: 1, name: "iPhone 13", price: 699, category: "phone" },
  { id: 2, name: "Samsung Galaxy A54", price: 449, category: "phone" },
  { id: 3, name: "MacBook Air M2", price: 1099, category: "laptop" },
  { id: 4, name: "Dell Inspiron 15", price: 620, category: "laptop" },
  { id: 5, name: "Google Pixel 7", price: 499, category: "phone" },
];

app.post("/recommend", async (req, res) => {
  const { userQuery } = req.body;

  const productList = products
    .map((p) => `${p.name} - $${p.price} (${p.category})`)
    .join("\n");

  const prompt = `
You are a product recommendation assistant.
User preference: "${userQuery}"

Products available:
${productList}

Return ONLY a JSON array of product names.
Example: ["Samsung Galaxy A54", "Google Pixel 7"]
`;

  try {
    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
    });

    const message = response?.choices?.[0]?.message?.content ?? "";
    let text = message.trim().replace(/```json|```/g, "");

    let names = [];
    try {
      names = JSON.parse(text);
    } catch {
      console.log("Could not parse:", text);
      return res.json({ recommendations: [] });
    }

    const recommendations = products.filter((p) => names.includes(p.name));
    return res.json({ recommendations });
  } catch (err) {
    console.error(err);
    return res.json({ recommendations: [] });
  }
});

app.listen(5000, () => {
  console.log("✅ Backend running at http://localhost:5000");
});
