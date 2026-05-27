var express = require('express');
var Books= require('../models/BookModel')
var BooksRouter=express.Router()

BooksRouter.get("/",async(req,res)=>{
    var books= await Books.find()
    res.send(books)
})


BooksRouter.get("/:id", async(req,res)=>{
    var book=await Books.findById(req.params.id)
    res.json(book)
})


BooksRouter.post("/",async (req,res)=>{
    var newBook= new Books(req.body)
    await newBook.save()
    res.json(newBook)
})
BooksRouter.put('/update/:id',async(req,res)=>{
    var book= new Books(req.body)
    await Books.findByIdAndUpdate(req.params.id,book)
    res.send(book)
})


BooksRouter.delete("/delete/:id", async(req,res)=>{
   await Books.findByIdAndDelete(req.params.id)
    res.send("Book deleted")
})

module.exports= BooksRouter