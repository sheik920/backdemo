import React, { useState, useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const ProductList = () => {
  const [ Products,setProducts] = useState([]);
  const [error,seterror] = useState("")

  useEffect(() => {
    fetch("http://localhost:4000/products", { method: "GET" })
      .then((response) => response.json())
      .then((data) =>{ setProducts(data)

      })
      .catch((error)=>{
        seterror(error.message);
      })
      
      
  }, []);

  return (
    <div>
      <h1>Product List</h1>
      <section className="sheik"> 
        {
          Products.map((product) =>(
            <Card key={product.id} style={{ width: '18rem' }} className="poda">
      <Card.Img variant="top" src={product.image} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
       
      </Card.Body>
      <Card.Footer
        styel={{
          display:"flex",
          justifycontent:"space-evenly",
          alignItems:"center",

        }}>
          <Card.Text>${product.price}</Card.Text>
          <Button variant="primary">Add to card</Button>
      </Card.Footer>
    </Card>
          ))
        }
      </section>
      {
        error && <p>{error}</p>
      }
   
    </div>
  );
}; // 👈 Make sure this bracket closes the component

export default ProductList;
