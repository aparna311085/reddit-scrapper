const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/search", async (req, res) => {
  const keyword = req.query.q;

  if (!keyword) {
    return res.json({ error: "Keyword required" });
  }

  try {
    const url = `https://www.reddit.com/search.json?q=${keyword}&limit=10`;
    const response = await axios.get(url);

    const posts = response.data.data.children.map(p => ({
      title: p.data.title,
      subreddit: p.data.subreddit_name_prefixed,
      description: p.data.selftext.slice(0, 120),
      author: p.data.author,
      comments: p.data.num_comments,
      url: "https://reddit.com" + p.data.permalink
    }));

    res.json(posts);

  } catch (error) {
    res.json({ error: "Reddit fetch failed" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
