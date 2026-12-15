import ProductCard from "../../components/ProductCard/ProductCard";
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../../context/ShopContext";
import "./Collection.css";
import Title from "../../components/Title/Title";

const Collection = () => {
  const { products, currency } = useContext(ShopContext);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortType, setSortType] = useState("relavent");

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilters = () => {
    let productsCopy = products.slice();
    console.log("category", category);
    if (category.length > 0) {
      productsCopy = productsCopy.filter((product) =>
        category.includes(product.category),
      );
    }
    console.log("subcategory", subCategory );
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((product) =>
        subCategory.includes(product.subCategory),
      );
    }
    console.log(productsCopy)

    setFilteredProducts(productsCopy);
  };

  const sortProducts = () => {
    let fpCopy = filteredProducts.slice();

    switch (sortType) {
      case "low-high":
        setFilteredProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilteredProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilters();
    }
  };

  useEffect(() => {
    sortProducts();
    console.log(sortType);
  }, [sortType]);

  useEffect(() => {
    applyFilters();
  }, [category, subCategory, products]);

  return (
    <div className="collections fade-in ">
      <div className="collection-title-container">
        <h2 className="filters" onClick={() => setShowFilters(!showFilters)}>
          FILTERS
        </h2>
      </div>
      <div className="collections-child">
        <div className={`${showFilters ? "" : "hidden"} collections-left`}>
          <div className="collections-categories">
            <p className="category-title">Categories</p>
            <div className="collection-category-input">
              <input
                type="checkbox"
                className="collections-checkbox"
                id="men"
                onChange={toggleCategory}
                value="Men"
              />
              <label htmlFor="men"> Men</label>
            </div>
            <div className="collection-category-input" id="category">
              <input
                type="checkbox"
                className="collections-checkbox"
                id="women"
                onChange={toggleCategory}
                value="Women"
              />
              <label htmlFor="women">Women</label>
            </div>
            <div className="collection-category-input">
              <input
                type="checkbox"
                className="collections-checkbox"
                id="kids"
                onChange={toggleCategory}
                value="Kids"
              />
              <label htmlFor="kids">Kids</label>
            </div>
          </div>
          <div className="collections-categories">
            <p className="category-title">Type</p>
            <div className="collection-category-input">
              <input
                type="checkbox"
                id="top-wear"
                className="collections-checkbox"
                value="Topwear"
                onChange={toggleSubCategory}
              />
              <label htmlFor="top-wear">Top Wear</label>
            </div>
            <div className="collection-category-input">
              <input
                type="checkbox"
                className="collections-checkbox"
                id="bottom-wear"
                onChange={toggleSubCategory}
                value="Bottomwear"
              />
              <label htmlFor="bottom-wear">Bottom Wear</label>
            </div>
            <div className="collection-category-input">
              <input
                type="checkbox"
                className="collections-checkbox"
                id="winter-wear"
                value="Winterwear"
                onChange={toggleSubCategory}
              />
              <label htmlFor="winter-wear">Winter Wear</label>
            </div>
          </div>
        </div>

        <div className="collections-right">
          <div className="collection-top">
            <div className="title-container">
              <Title text1={"All"} text2={"Collections"} />
            </div>
            <select
              className="sorting-container"
              onChange={(e) => setSortType(e.target.value)}
            >
              <option value="relavent">Sort by: Relavent</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High To Low</option>
            </select>
          </div>
          <div className="products-container">
            {filteredProducts.map((product) => (
              <ProductCard product={product} key={product._id} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
