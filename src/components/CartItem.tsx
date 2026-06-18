interface CartItemProps {
    name: string;
    price: number;
  }
  
  const CartItem = ({ name, price }: CartItemProps) => {
    return (
      <div className="border p-4 rounded mb-3">
        <h3 className="font-semibold">
          {name}
        </h3>
  
        <p>
          ₹{price}
        </p>
      </div>
    );
  };
  
  export default CartItem;