import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extension: true}));

app.get("/", function(res, req) {
    res.render("home", {posts:posts});
});

app.get("/compose", (functionreq, res) => {
  res.render("compose");
});

app.post("/compose", (req, res) => {
  const post = {
    title: req.body.postTitle,
    content: req.body.postBody
  };
  posts.push(post);
  res.redirect("/");
});

app.get("/post/:postTitle", (req, res) => {
  const requestedTitle = req.params.postTitle.toLowerCase();
  const post = post.find(p => p.title.toLowerCase() === requestedTitle);

if (post) {
    res.render("post", { title: post.title, content: post.content });
  } else {
    res.send("Post not found");
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
