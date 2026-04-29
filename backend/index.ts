import express from "express";

const app = express()

app.post("/conversation", async (req,res)=>{
     
    // Get the query from the user

    // Make sure the user has enough credits to hit the access endpoint

    //Check if we have web search indexed for the similar query

    //web search to gather resources

    // do some context engineering

    // hit the llm and stream back the response

    // also stream back the sources and follow up questions
    
    // close teh event stream

})

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
});