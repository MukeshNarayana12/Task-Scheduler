const express = require("express");
const app = express();
const path = require("path");
const fs = require('fs');
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname, "public")));
app.set('view engine', 'ejs');

app.get('/', function(req, res) {
    fs.readdir(`./files`, function(err, files) {
        if(err) {
            console.log(err.message);
            res.render("index", {files : []});
        }
        else {
            console.log(files);
            res.render("index", {files : files});
        }
    });
});

app.post('/create', function(req, res) {
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.text, function(err) {
        if(err) console.log(err);
    })
    res.redirect("/");
});

app.get('/read/:filename', function(req, res) {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, "files", filename);

    fs.readFile(filePath, 'utf-8', function(err, data) {
        if(err) res.status(404).send("File Not Found");
        else res.render("read", {filename : filename, content : data});
    });
});

app.get('/edit/:filename', function(req, res) {
    res.render('edit', {filename : req.params.filename});
});

console.log("Version 2");

app.listen(port);