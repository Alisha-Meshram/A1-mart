import { useState } from 'react';
import { Badge } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { CiHeart } from "react-icons/ci";

function Cardesh({ image, title, description, price, id,setcart,addWishlist }) {
   
    return (
        <Card style={{ height:'38rem', width: '18rem' }}>
            <Card.Img className='border border-1 border-dark p-2 mt-2' style={{height:'16rem'}} variant="top" src={image} />
            <Card.Body>
                <Card.Title className='fs-6 fw-bolder'>{title}</Card.Title>
                <Card.Text style={{fontSize:'0.9rem'}}>
                    {description.slice(0, 150) + "..."}
                </Card.Text>

                <Card.Text><Badge bg={"success"}> ₹ {price} </Badge></Card.Text>
                <Button variant="outline-dark" onClick={()=>{setcart({id,title,image,price,quantity:1})}} >Add to Cart</Button>
<Button  variant="outline-dark"  className='mx-3' onClick={()=>{addWishlist({id,title,price,image})}}><CiHeart /></Button>
            </Card.Body>
        </Card>
    );
}

export default Cardesh;