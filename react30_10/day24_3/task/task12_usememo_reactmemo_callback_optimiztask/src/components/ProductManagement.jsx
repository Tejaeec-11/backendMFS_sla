//task1
import { useMemo, useState } from "react";

const ProductManagement = () => {

    // 1. Product Array
    const products = [
        { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
        { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
        { id: 3, name: "Shirt", category: "Fashion", price: 1000 },
        { id: 4, name: "Shoes", category: "Fashion", price: 2500 },
        { id: 5, name: "Headphones", category: "Electronics", price: 3000 },
        { id: 6, name: "Watch", category: "Accessories", price: 4000 },
        { id: 7, name: "Bag", category: "Accessories", price: 1500 },
        { id: 8, name: "Tablet", category: "Electronics", price: 15000 },
        { id: 9, name: "Jeans", category: "Fashion", price: 1800 },
        { id: 10, name: "Keyboard", category: "Electronics", price: 1200 }
    ];

    // States
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");
    const [theme, setTheme] = useState(false);

    // 2. Search and Filter using useMemo
    const filteredProducts = useMemo(() => {
    console.log("Search and Filter calculation");
    return products.filter((product) => {
    const searchMatch = product.name.toLowerCase().includes(search.toLowerCase());
    const categoryMatch = category === "All" || product.category === category;
    return searchMatch && categoryMatch;
        });

    }, [search, category]);

    // 3. Sort Products using useMemo
    const sortedProducts = useMemo(() => {
    console.log("Sorting calculation");
    const result = [...filteredProducts];
    if (sort === "low") {
            result.sort((a, b) => a.price - b.price);
    }if (sort === "high") {
            result.sort((a, b) => b.price - a.price);
    }
    return result;
    }, [filteredProducts, sort]);

    // 4. Calculate Total Price using useMemo
    const totalPrice = useMemo(() => {
       console.log("Total price calculation");
       return sortedProducts.reduce((total, product) => 
        total + product.price,0
    );
    }, [sortedProducts]);

    return (
        <div style={{backgroundColor: theme ? "#222" : "#fff",color: theme ? "#fff" : "#222",padding: "20px",minHeight: "100vh"}}>
        <h2>Product Management</h2>{/* 5. Light / Dark Theme */}
        <button onClick={() => setTheme(!theme)}>{theme ? "Light Theme" : "Dark Theme"}</button><br /><br />
{/*Search*/}
            <input onChange={(e) => setSearch(e.target.value)}  value={search} type="text" placeholder="Search product..."/><br /><br />
{/*Category Filter*/}
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Accessories">Accessories</option>
            </select><br /><br />
{/* Sort */}
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="default">Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
            </select><br /><br />
{/* Display Products */}
            <h3>Product List</h3>{sortedProducts.map((product) => (
                <div key={product.id}>
                    <p>{product.name} - {product.category} - ₹{product.price}</p>
                </div>
            ))}
            {sortedProducts.length === 0 && (<p>No products found</p>)}
{/* Total Price */}
            <h3>Total Price: ₹{totalPrice.toLocaleString("en-IN")}</h3>
            <h4>Total Products: {sortedProducts.length}</h4>
            </div>
    );
};

export default ProductManagement;
