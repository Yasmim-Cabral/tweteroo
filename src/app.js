import express, { json } from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import Joi from "joi";

import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(json());

const dataBaseURL = process.env.DATABASE_URL;
const port = process.env.PORT;

const mongoClient = new MongoClient(dataBaseURL);
let db;

mongoClient.connect()
    .then(() => db = mongoClient.db())
    .catch(() => console.log(err.message))

app.post("/sign-up", async (req, res) => {
    const user = req.body;

    const userSchema = Joi.object({
        username: Joi.string().required(),
        avatar: Joi.string().required()
    })

    const validation = userSchema.validate(user, { abortEarly: false });

    if (validation.error) {
        const mensagens = validation.error.details.map(detail => detail.message);
        return res.status(422).send(mensagens);
    }

    try {
        await db.collection("users").insertOne(user);

        res.status(201).send("Criado com sucesso!");
    } catch (error) {
        console.error("Erro ao inserir usuário no MongoDB:", error);
        res.status(500).send("Erro interno ao tentar salvar o usuário.")
    }
})

app.post("/tweets", async (req, res) => {
    const tweetData = req.body;

    const tweetSchema = Joi.object({
        username: Joi.string().required(),
        tweet: Joi.string().required()
    });

    const validation = tweetSchema.validate(tweetData, { abortEarly: false });

    if (validation.error) {
        const mensagens = validation.error.details.map(detail => detail.message);
        return res.status(422).send(mensagens);
    }

    try {
        const existingUser = await db.collection("users").findOne({ username: tweetData.username });

        if (!existingUser) {
            return res.status(401).send("Usuário não autorizado. Faça o sign-up primeiro.");
        }

        await db.collection("tweets").insertOne(tweetData);

        res.status(201).send("Tweet criado com sucesso!");

    } catch (error) {
        console.error("Erro ao processar tweet ou acessar o banco de dados:", error);
        res.status(500).send("Erro interno do servidor.");
    }
});

app.get("/tweets", async (req, res) => {
    try {
        const tweets = await db.collection("tweets")
            .find()
            .sort({ timestamp: -1 })
            .toArray();

        if (tweets.length === 0) {
            return res.status(200).send([]);
        }

        const users = await db.collection("users").find({}, { projection: { username: 1, avatar: 1, _id: 0 } }).toArray();

        const userMap = users.reduce((acc, user) => {
            acc[user.username] = user.avatar;
            return acc;
        }, {});

        const sortedTweets = tweets.map(tweet => {
            const avatar = userMap[tweet.username] || null;

            return {
                _id: tweet._id,
                username: tweet.username,
                tweet: tweet.tweet,
                avatar: avatar
            };
        });

        res.status(200).send(sortedTweets);
    } catch (error) {
        console.error("Erro ao buscar tweets:", error);
        res.status(500).send("Erro interno do servidor ao buscar tweets.");
    }
});




app.listen(port, () => {
    console.log(`Server is up and running on port ${port}`);
})
