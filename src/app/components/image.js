import products from "../data-sources/product";

export default function Image() {
  return <img src={products.path} className="w-[100%]" alt={products.name} />;
}
