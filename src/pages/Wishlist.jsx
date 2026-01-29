import React from "react";

const Wishlist = ({ wishList }) => {
  return (
    <div className="container-fluid">
      <div className="d-flex gap-3">
        {wishList.map((items) => {
          return (
            <div
              className="my-4"
              key={items.key}
              style={{ border: "2px solid black", padding: "1rem" }}
            >
              <img
                style={{ height: "100px", width: "100px" }}
                src={items.image}
                alt={items.title}
              />
              <h4 style={{fontSize:'1rem',margin:'1rem 0'}}>{items.title}</h4>
              <p>{items.price}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Wishlist;
