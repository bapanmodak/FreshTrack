require("dotenv").config();
const express = require('express');
const cors = require('cors');
var jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;


// MiddleWare
app.use(express.json());
app.use(cors({
  origin: ["https://food-expiry-tracker-system.surge.sh"],
  credentials: true
}))
app.use(cookieParser())

const logger = (req, res, next) => {
  // console.log("inside the logger middleware");
  next()
}


const verifyToken = (req, res, next) => {
  const token = req?.cookies?.token;
  // console.log("cookie un the middleware", token);
  if (!token) {
    return res.status(401).send({ message: "Unauthorize access" })
  }
  // verify token
  jwt.verify(token, process.env.JWT_ACCESS_SECRET, (error, decoded) => {
    if (error) {
      return res.status(401).send({ message: "Unauthorize access" })
    }
    req.decoded = decoded;
    next()
  })


}


// const { config } = require("dotenv");
const uri = `mongodb+srv://${process.env.FOOD_EXPIRY_USER}:${process.env.FOOD_EXPIRY_PASSWORD}@cluster0.8earouo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();


    const foodsCollections = client.db("FoodExpiryTracker").collection("FoodsData")

    const commentsCollections = client.db("FoodExpiryTracker").collection("commentsData")


    // JWT related token api
    app.post("/jwt", async (req, res) => {
      const { email } = req.body;

      const user = { email };
      const token = jwt.sign(user, process.env.JWT_ACCESS_SECRET, { expiresIn: "2d" });

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "None",
      })
      res.send({ success: true })
    })

    // Get all items 
    app.get("/foods", async (req, res) => {
      const result = await foodsCollections.find().toArray();
      res.send(result)
    })

    // Extract a specific post from all posts

    app.get("/foods/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await foodsCollections.findOne(query);
      res.send(result);
    })

    // Nearly expire items 
    app.get("/nearlyExpire", async (req, res) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const fiveDaysLater = new Date(today);
      fiveDaysLater.setDate(today.getDate() + 5);

      const nearlyExpire = await foodsCollections.find({
        expiryDate: {
          $gte: today,
          $lte: fiveDaysLater
        }
      })
        .sort({ expiryDate: 1 })
        .limit(6)
        .toArray();

      res.send(nearlyExpire);
    });


    // Expired Foods
    app.get("/expired", async (req, res) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const allFoods = await foodsCollections.find().toArray();

      const expiredItems = allFoods.filter(item => {
        const expDate = new Date(item.expiryDate);
        return expDate < today;
      });

      res.send(expiredItems);
    });

    // fresh Foods - showing expiry within next 7 days
    app.get("/freshFoods", async (req, res) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const sevenDaysLater = new Date(today);
      sevenDaysLater.setDate(today.getDate() + 7);
      sevenDaysLater.setHours(23, 59, 59, 999);
      const freshFoods = await foodsCollections.find({
        expiryDate: {
          $gte: today,
          $lte: sevenDaysLater
        }
      }).sort({ expiryDate: 1 }).toArray();

      res.send(freshFoods);
    });

    // show only user post
    app.get("/foodsByUser", logger, verifyToken, async (req, res) => {
      const email = req.query.email;

      if (email !== req.decoded.email) {
        return res.status(403).send({ message: "Forbidden access" })
      }

      const query = {
        email: email
      }
      const result = await foodsCollections.find(query).toArray();
      res.send(result); // ✅ always send array

    });


    // all foods and add foods
    app.post("/foods", verifyToken, async (req, res) => {
      const data = req.body;
      data.email = req.decoded.email;

      if (data.expiryDate) {
        data.expiryDate = new Date(data.expiryDate);
      }

      const result = await foodsCollections.insertOne(data);
      res.send(result);
    });

    // Comments Post
    app.post("/comments", verifyToken, async (req, res) => {
      const newComments = req.body;
      const result = await commentsCollections.insertOne(newComments);
      res.send(newComments)
    })

    // specify post update
    app.put("/foods/:id", verifyToken, async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updatePost = req.body;
      const updateDoc = {
        $set: updatePost
      };
      const result = await foodsCollections.updateOne(filter, updateDoc, options);
      res.send(result)
    });


    // Add notes
    app.patch("/addNote/:id", verifyToken, async (req, res) => {
      const id = req.params.id;
      const { note } = req.body;

      const filter = { _id: new ObjectId(id) };

      const updateDoc = {
        $push: {
          notes: note
        }
      }
      const result = await foodsCollections.updateOne(filter, updateDoc);
      res.send(result);
    })

    // specify post delete
    app.delete("/foods/:id", verifyToken, async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await foodsCollections.deleteOne(query);
      res.send(result)
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get("/", (req, res) => {
  res.send("Welcome....... I am Bapan Modak")
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
