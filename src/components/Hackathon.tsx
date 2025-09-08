import React, { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

const Hackathon: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Laptop Dell XPS 13", price: 29390000, inStock: true },
    { id: 2, name: "Chuột Logitech MX Master 3S", price: 2490000, inStock: false },
    { id: 3, name: "Bàn phím Keychron K6", price: 2190000, inStock: true },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [inStock, setInStock] = useState(true);

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || price <= 0) return;
    setProducts([
      ...products,
      { id: Date.now(), name, price, inStock },
    ]);
    setName("");
    setPrice(0);
    setInStock(true);
  };

  const toggleStock = (id: number) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, inStock: !p.inStock } : p
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6 font-sans">
      <h1 className="text-2xl font-bold text-center text-white bg-blue-600 p-4 rounded-lg">
        Quản lý Sản phẩm
      </h1>
      <h3 className="font-bold text-[20px] text-center p-4 rounded-lg bg-white shadow-md h-15"> Thêm sản phẩm mới</h3>
      <form
        onSubmit={addProduct}
        className="flex gap-3 items-center bg-white shadow-md p-4 rounded-lg"
      >
        <input
          type="text"
          placeholder="Tên sản phẩm"
          className="border p-2 rounded w-1/3 border-[#e3e9ef] ml-90 w-60"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Giá (đ)"
          className="border p-2 rounded w-1/4 border-[#e3e9ef] w-50"
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
          />
          Còn hàng
        </label>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Thêm
        </button>
      </form>
      <div className="items-center bg-white shadow-md p-4 rounded-lg my-6">
        <h3 className="font-bold text-[20px] text-center p-4 rounded-lg">Danh sách sản phẩm</h3>
        <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Tên sản phẩm</th>
            <th className="p-3 text-left">Giá</th>
            <th className="p-3 text-left">Trạng thái</th>
            <th className="p-3 text-left">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-3">{p.name}</td>
              <td className="p-3 font-bold text-green-600">
                {p.price.toLocaleString("vi-VN")} đ
              </td>
              <td className="p-3">
                {p.inStock ? (
                  <span className="text-green-600 font-bold" style={{border: "1px solid #d0fae5", borderRadius: "15px", background: "#d0fae5", padding: "5px"}}>Còn hàng</span>
                ) : (
                  <span className="text-red-600 font-bold" style={{border: "1px solid #ffe4e6", borderRadius: "15px", background: "#ffe4e6", padding: "5px"}}>Hết hàng</span>
                )}
              </td>
              <td className="p-3 flex gap-2">
                <button
                  className="px-3 py-1 bg-white text-[#97c3ff] rounded hover:bg-blue-600"
                  style={{border: "1px solid #97c3ff"}}
                  onClick={() => toggleStock(p.id)}
                >
                  Đánh dấu
                </button>
                <button
                  className="px-3 py-1 bg-white text-red-500 rounded hover:bg-red-600"
                  style={{border: "1px solid red"}}
                  onClick={() => deleteProduct(p.id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p className="mt-3 text-right text-gray-600">
        Tổng: {products.length} sản phẩm
      </p>
    </div>
  );
};

export default Hackathon;
