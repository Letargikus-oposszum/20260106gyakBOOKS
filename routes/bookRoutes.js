import express, { Router } from "express";
import * as booksTable from "../data/booksTable.js";

const router = Router();

router.get("/books", (req, res) => {
  return res.json(booksTable.getbooks());
});

router.get("/books/:id", (req, res) => {
  const id = req.params.id;
  const book = res.json(booksTable.getBooksById(id));
  if (!book) {
    return res.status(404).json({ message: "The book you're looking for does not exist!" });
  }
  return res.json(book);
});

router.post("/books",(req,res)=>{
    const {name, author, year} = req.body;

    if (!name || !author || !year){
        return res.status(400).json({message:"Some data are missing!"})
    }
    const newBook = booksTable.createBook(name,author,year);
    return res.json(newBook);
})

router.put("/books/:id", (req,res)=>{
    
})
