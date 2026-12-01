import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Header from "./components/Header";
import PrivateRoute from "./components/PrivateRoute";
import CreateListing from "./pages/CreateListing";
import UpdateListing from "./pages/UpdateListing";
import Listing from "./pages/Listing";
import Search from "./pages/Search";

import Products from "./pages/Products";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Catalog from "./pages/Catalog";
import ProductsList from "./pages/ProductsList";

import CreateCategory from "./pages/CreateCategory";
import UpdateCategory from "./pages/UpdateCategory";
import Category from "./pages/Category";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/sign-in" element={<SignIn />}></Route>
        <Route path="/sign-up" element={<SignUp />}></Route>
        <Route path="/products" element={<Products />}></Route>
        <Route path="/productslist" element={<ProductsList />}></Route>
        <Route path="/services" element={<Services />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/catalog" element={<Catalog />}></Route>
        {/* <Route path="/catalog/:id" element={<Catalog />} /> */}
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/search" element={<Search />}></Route>
        <Route path="/listing/:listingId" element={<Listing />}></Route>
        <Route path="/category/:categoryId" element={<Category />}></Route>
        <Route element={<PrivateRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-listing" element={<CreateListing />} />
          <Route
            path="/update-listing/:listingId"
            element={<UpdateListing />}
          />
          <Route path="/create-category" element={<CreateCategory />} />
          <Route
            path="/update-category/:categoryId"
            element={<UpdateCategory />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
