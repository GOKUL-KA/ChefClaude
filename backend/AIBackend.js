import { InferenceClient } from "@huggingface/inference";
import dotenv from "dotenv"
import express from 'express'
import cors from 'cors'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

const client = new InferenceClient(process.env.HF_TOKEN);

app.post('/get-recipe', async (req, res) => {

  const {content, system} = req.body
  try{
    const chatCompletion = await client.chatCompletion({
      model: "meta-llama/Meta-Llama-3-8B-Instruct:featherless-ai",
      messages: [

        {
          role: 'system',
          content: system,
        },

        {
          role: "user",
          content: content,
        },

      ],
    });
    res.json(chatCompletion.choices[0].message)


  }
  catch (err) {
    console.error(err)
    res.status(500).send(err.message)
  }


})

app.listen(5000, () => console.log("Server running on port 5000"))


