import React from "react";
import { Button, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";

const NewProduct = () => {
  let paperStyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };

  /*[
  {
    "id": 0,
    "title": "string",
    "price": 0.1,
    "description": "string",
    "category": "string",
    "image": "http://example.com",
    "rating":{
    "rate":7.1,
    "count":120}
  }
]*/

  let [newProduct, setNewPoduct] = useState({
    title: "",
    price: 0.1,
    description: "you enjoy your joystick ",
    category: "",
    image: "http://example.com",
    rating: {
      rate: 0,
      count: 0,
    },
  });
  let handleChange = (e) =>{
    let {value,name} = e.target

    setNewPoduct({
      ...newProduct,
      [name]:value
    })
    



  }
  console.log(newProduct)

  return (
    <Paper elevation={20} style={paperStyle}>
      <Typography variant="h5"> Create New product</Typography>
      <div component="form" style={{ display: "grid", gap: "20px" }}>
        <TextField
          value={newProduct.title}
          name="title"
          label="Title"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <TextField
          value={newProduct.category}
          name="Category"
          label="category"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <div container space={2}>
          <div size={6}>
            <TextField
              value={newProduct.rating.rate}
              name="rating"
              type="number"
              label="rate"
              variant="outlined"
              onChange={handleChange}
            />
            <Button color="secondary" fullWidth>
              Add
            </Button>
          </div>
        </div>
      </div>
    </Paper>
  );
};

export default NewProduct;
