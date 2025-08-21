import express from "express"
import bodyParser from "body-parser"
import pg from "pg"

const db = new pg.Client({
    user:"postgres",
    host:"localhost",
    database:"database_name",
    password:"your_password",
    port:"your_port", 
});

db.connect()

const port = 3000;
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set('view engine', 'ejs'); 

let todoList = [];

app.get("/", async (req,res) => {
    try {
        const result = await db.query("SELECT * FROM item_list ORDER BY id ASC");
        todoList = result.rows;
        res.render("index.ejs", {
            totaloflist: todoList,
        }) 
    } catch (err) {
        console.log(err);
    }
}); 

app.post("/add", async (req,res) => {
    const item = req.body.newItem;
    try {
        
        await db.query("INSERT INTO item_list (item, status) VALUES ($1, $2)", [item, 'not done']);
        res.redirect("/");
    } catch (err) {
        console.log(err);
    }
});

app.post("/delete", async (req, res) => {
    const itemId = req.body.itemId; 
    try {
        await db.query("DELETE FROM item_list WHERE id = $1", [itemId]);
        res.redirect("/");
    } catch (err) {
        console.log(err);
    }
});

app.post("/action", async (req, res) => {
    const itemId = req.body.itemId; 
    try {
        const currentItem = await db.query("SELECT status FROM item_list WHERE id = $1", [itemId]);
        const currentStatus = currentItem.rows[0].status;
        
        console.log(currentStatus);
       
        const newStatus = currentStatus === 'done' ? 'not done' : 'done';
        
        await db.query("UPDATE item_list SET status = $1 WHERE id = $2", [newStatus, itemId]);
        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.redirect("/");
    }
});

app.listen(port, () => {
    console.log(`Server running on ${port}`);
});