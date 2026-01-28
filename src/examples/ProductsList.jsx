export const ProductsList = ({ products }) => {
  //      const products = [
  //     {
  //       id: 1,
  //       product: "Laptop",
  //       price: 35000,
  //     },
  //     {
  //       id: 1,
  //       product: "Watch",
  //       price: 15000,
  //     },
  //     {
  //       id: 1,
  //       product: "Washnig Machine",
  //       price: 50000,
  //     },
  //     {
  //       id: 1,
  //       product: "Mobile",
  //       price: 11000,
  //     },
  //   ];
  const productElements = products
    .filter((product) => {
      return product.price > 15000;
    })
    .map((product) => {
      return (
        <>
          <div key={product.id}>
            {product.product} : {product.price}
          </div>
        </>
      );
    });
  return <>{productElements}</>;
};
