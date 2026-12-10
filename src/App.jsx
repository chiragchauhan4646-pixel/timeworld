
import React, { useEffect, useState } from "react";
import "./App.css";

const initialProducts = [
  // MEN'S WATCHES (10)
  { id: 1, name: "Classic Gold Watch", category: "Men", price: 4999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
  { id: 2, name: "Silver Luxury Watch", category: "Men", price: 5999, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600" },
  { id: 3, name: "Premium Brown Watch", category: "Men", price: 6999, image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600" },
  { id: 4, name: "Luxury Black Watch", category: "Men", price: 7999, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600" },
  { id: 5, name: "Classic Leather Watch", category: "Men", price: 4499, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600" },
  { id: 6, name: "Royal Blue Dial Watch", category: "Men", price: 5499, image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600" },
  { id: 7, name: "Executive Steel Watch", category: "Men", price: 8999, image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600" },
  { id: 8, name: "Golden Chronograph", category: "Men", price: 7499, image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=600" },
  { id: 9, name: "Elegant Silver Dial", category: "Men", price: 3999, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600" },
  { id: 10, name: "Royal Black Leather", category: "Men", price: 6499, image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600" },

  // WOMEN'S WATCHES (10)
  { id: 11, name: "Rose Gold Beauty", category: "Women", price: 4299, image: "https://images.unsplash.com/photo-1549972574-8e3e1ed6a347?w=600" },
  { id: 12, name: "Elegant Diamond Watch", category: "Women", price: 6999, image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600" },
  
  { id: 14, name: "Golden Charm Watch", category: "Women", price: 5999, image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600" },
  { id: 15, name: "Pink Luxury Watch", category: "Women", price: 3799, image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600" },
  { id: 16, name: "Fashion Silver Watch", category: "Women", price: 4599, image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=601" },
  { id: 17, name: "Classic Ladies Watch", category: "Women", price: 3299, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=601" },
  { id: 18, name: "Luxury Rose Bracelet", category: "Women", price: 7499, image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600" },
  { id: 19, name: "White Dial Elegance", category: "Women", price: 3999, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600" },
  { id: 20, name: "Premium Golden Ladies", category: "Women", price: 6499, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600" },

  // SPORTS WATCHES (10)
  { id: 21, name: "Black Sport Watch", category: "Sports", price: 3499, image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600" },
  { id: 22, name: "Digital Fitness Watch", category: "Sports", price: 2999, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600" },
  { id: 23, name: "Outdoor Adventure Watch", category: "Sports", price: 4999, image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600" },
  { id: 24, name: "Runner Pro Watch", category: "Sports", price: 3999, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600" },
  { id: 25, name: "Fitness Tracker Watch", category: "Sports", price: 2599, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600" },
  { id: 26, name: "Military Sports Watch", category: "Sports", price: 5499, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=602" },
  { id: 27, name: "Smart Active Watch", category: "Sports", price: 6999, image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=602" },
  { id: 28, name: "Waterproof Sport Watch", category: "Sports", price: 4499, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=602" },
  { id: 29, name: "Professional Runner", category: "Sports", price: 5999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=602" },
  { id: 30, name: "Extreme Sports Watch", category: "Sports", price: 7999, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=602" }
];

const defaultAdmin = {
  name: "Admin",
  email: "admin@timeworld.com",
  password: "admin123",
  role: "admin"
};

function App() {
  // PRODUCTS
  const [products, setProducts] = useState(() => {
    let savedProducts = [];

    try {
      savedProducts = JSON.parse(localStorage.getItem("tw_products") || "[]");
    } catch {
      savedProducts = [];
    }

    // Load 30 default watches and preserve admin-added products.
    const adminAddedProducts = savedProducts.filter(product =>
      Number(product.id) > 30 || !Number.isFinite(Number(product.id))
    );

    return [...initialProducts, ...adminAddedProducts];
  });

  // USERS
  const [users, setUsers] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("tw_users")) || [];

    return saved.some(u => u.email.toLowerCase() === defaultAdmin.email)
      ? saved
      : [...saved, defaultAdmin];
  });

  // LOGGED-IN USER
  const [user, setUser] = useState(null);

  // CART
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("tw_cart")) || []
  );

  // ORDERS
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("tw_orders")) || []
  );

  // FEEDBACK
  const [feedbacks, setFeedbacks] = useState(() =>
    JSON.parse(localStorage.getItem("tw_feedbacks")) || []
  );

  // WEBSITE OPENS ON REGISTER PAGE
  const [page, setPage] = useState("register");

  const [category, setCategory] = useState("All");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [addressForm, setAddressForm] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [buyNowProduct, setBuyNowProduct] = useState(null);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Men",
    price: "",
    image: ""
  });

  // FORGOT PASSWORD
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // CONTACT FORM
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // FEEDBACK FORM
  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    rating: "5",
    message: ""
  });

  // SAVE PRODUCTS
  useEffect(() => {
    localStorage.setItem("tw_products", JSON.stringify(products));
  }, [products]);

  // SAVE USERS
  useEffect(() => {
    localStorage.setItem("tw_users", JSON.stringify(users));
  }, [users]);

  // SAVE USER
  useEffect(() => {
    localStorage.setItem("tw_user", JSON.stringify(user));
  }, [user]);

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("tw_cart", JSON.stringify(cart));
  }, [cart]);

  // SAVE ORDERS
  useEffect(() => {
    localStorage.setItem("tw_orders", JSON.stringify(orders));
  }, [orders]);

  // SAVE FEEDBACK
  useEffect(() => {
    localStorage.setItem("tw_feedbacks", JSON.stringify(feedbacks));
  }, [feedbacks]);

  // CART TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // FILTER PRODUCTS
  const filteredProducts = category === "All"
    ? products
    : products.filter(p => p.category === category);

  // ADD TO CART
  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    alert("Product added to cart!");
  }

  // INCREASE QUANTITY
  function increase(id) {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  }

  // DECREASE QUANTITY
  function decrease(id) {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0));
  }

  // REMOVE CART ITEM
  function removeItem(id) {
    setCart(cart.filter(item => item.id !== id));
  }

  // REGISTER
  function register(e) {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();

    if (users.some(u => u.email.toLowerCase() === email)) {
      alert("Email already registered!");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    const newUser = {
      name: form.name.trim(),
      email,
      password: form.password,
      role: "user"
    };

    setUsers(prev => [...prev, newUser]);

    setForm({
      name: "",
      email: "",
      password: ""
    });

    alert("Registration successful! Please login.");

    setUser(null);
    setPage("login");
  }

  // LOGIN
  function login(e) {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();

    const foundUser = users.find(
      u =>
        u.email.toLowerCase() === email &&
        u.password === form.password
    );

    if (!foundUser) {
      alert("Invalid email or password!");
      return;
    }

    setUser(foundUser);

    setForm({
      name: "",
      email: "",
      password: ""
    });

    setPage("home");

    alert("Login successful!");
  }

  // FORGOT PASSWORD
  function forgotPassword(e) {
    e.preventDefault();

    const email = forgotEmail.trim().toLowerCase();

    const foundUser = users.find(
      u => u.email.toLowerCase() === email
    );

    if (!foundUser) {
      alert("Email not registered!");
      return;
    }

    if (foundUser.role === "admin") {
      alert("Admin password cannot be changed using this option.");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setUsers(prev =>
      prev.map(u =>
        u.email.toLowerCase() === email
          ? { ...u, password: newPassword }
          : u
      )
    );

    setForgotEmail("");
    setNewPassword("");
    setConfirmPassword("");

    alert("Password changed successfully! Please login.");

    setPage("login");
  }

  // LOGOUT
  function logout() {
    setUser(null);
    setPage("home");
    alert("Logged out successfully!");
  }

  // BUY NOW
  function buyNow(product) {
    if (!user) {
      alert("Please login first!");
      setPage("login");
      return;
    }

    setBuyNowProduct(product);
    setPage("address");
  }

  // CHECKOUT
  function checkout() {
    if (!user) {
      alert("Please login first!");
      setPage("login");
      return;
    }

    if (cart.length === 0) return;

    setBuyNowProduct(null);
    setPage("address");
  }

  // CONFIRM ORDER
  function confirmOrder(e) {
    e.preventDefault();

    if (!user) {
      alert("Please login first!");
      setPage("login");
      return;
    }

    if (!/^[0-9]{10}$/.test(addressForm.mobile)) {
      alert("Mobile number must be exactly 10 digits!");
      return;
    }

    const orderedItems = buyNowProduct
      ? [{ ...buyNowProduct, quantity: 1 }]
      : cart;

    const orderTotal = orderedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (orderedItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrder = {
      id: Date.now(),
      customer: addressForm.name,
      email: addressForm.email,
      userEmail: user.email,
      mobile: addressForm.mobile,
      address: addressForm.address,
      city: addressForm.city,
      state: addressForm.state,
      pincode: addressForm.pincode,
      products: orderedItems,
      total: orderTotal,
      date: new Date().toLocaleString(),
      status: "Confirmed"
    };

    setOrders(prev => [...prev, newOrder]);

    alert("Your order has been successfully placed!");

    if (!buyNowProduct) {
      setCart([]);
    }

    setBuyNowProduct(null);

    setAddressForm({
      name: "",
      mobile: "",
      email: "",
      address: "",
      city: "",
      state: "",
      pincode: ""
    });

    // OPEN FEEDBACK PAGE AFTER ORDER CONFIRMATION
    setFeedbackForm({
      name: user.name,
      rating: "5",
      message: ""
    });

    setPage("feedback");
  }

  // ADD PRODUCT
  function addProduct(e) {
    e.preventDefault();

    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      alert("Please fill all product details!");
      return;
    }

    const product = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price)
    };

    setProducts(prev => [...prev, product]);

    setNewProduct({
      name: "",
      category: "Men",
      price: "",
      image: ""
    });

    alert("Product added successfully!");
  }

  // DELETE PRODUCT
  function deleteProduct(id) {
    if (window.confirm("Delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  }

  // CONTACT FORM
  function submitContact(e) {
    e.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    setContactForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  }

  // FEEDBACK FORM
  function submitFeedback(e) {
    e.preventDefault();

    const newFeedback = {
      id: Date.now(),
      name: feedbackForm.name,
      rating: Number(feedbackForm.rating),
      message: feedbackForm.message,
      date: new Date().toLocaleString()
    };

    setFeedbacks(prev => [...prev, newFeedback]);

    alert("Thank you for your valuable feedback!");

    setFeedbackForm({
      name: user ? user.name : "",
      rating: "5",
      message: ""
    });

    setPage("home");
  }

  return (
    <div>

      {/* NAVBAR */}
      <nav>
        <div className="logo" onClick={() => setPage("home")}>
          TIMEWORLD
        </div>

        <div className="nav-links">

          <button onClick={() => setPage("home")}>
            HOME
          </button>

          <button onClick={() => {
            setCategory("All");
            setPage("collection");
          }}>
            COLLECTION
          </button>

          <button onClick={() => setPage("about")}>
            ABOUT
          </button>

          <button onClick={() => setPage("contact")}>
            CONTACT
          </button>

          <button onClick={() => setPage("feedback")}>
            FEEDBACK
          </button>

          <button onClick={() => setPage("cart")}>
            CART ({cart.length})
          </button>

          {user && (
            <button onClick={() => setPage("myorders")}>
              MY ORDERS
            </button>
          )}

          {user?.role === "admin" && (
            <button onClick={() => setPage("admin")}>
              ADMIN
            </button>
          )}

          {user ? (
            <>
              <button onClick={() => setPage("home")}>
                {user.name}
              </button>

              <button onClick={logout}>
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setPage("login")}>
                LOGIN
              </button>

              <button onClick={() => setPage("register")}>
                REGISTER
              </button>
            </>
          )}

        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <div className="hero">
            <h1>TIMELESS STYLE</h1>

            <p>
              Discover watches that define your personality.
            </p>

            <button onClick={() => setPage("collection")}>
              SHOP NOW
            </button>
          </div>

          <div className="section">
            <h2>OUR COLLECTION</h2>

            <div className="products">
              {products.slice(0, 4).map(product => (
                <div className="product" key={product.id}>
                  <img src={product.image} alt={product.name} />

                  <h3>{product.name}</h3>

                  <p className="price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <div className="product-actions">
                    <button onClick={() => addToCart(product)}>
                      ADD TO CART
                    </button>

                    <button onClick={() => buyNow(product)}>
                      BUY NOW
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* COLLECTION PAGE */}
      {page === "collection" && (
        <div className="section">
          <h2>WATCH COLLECTION</h2>

          <div className="filters">
            {["All", "Men", "Women", "Sports"].map(c => (
              <button
                key={c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="products">
            {filteredProducts.map(product => (
              <div className="product" key={product.id}>
                <img src={product.image} alt={product.name} />

                <h3>{product.name}</h3>

                <p>{product.category}</p>

                <p className="price">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <div className="product-actions">
                  <button onClick={() => addToCart(product)}>
                    ADD TO CART
                  </button>

                  <button onClick={() => buyNow(product)}>
                    BUY NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CART PAGE */}
      {page === "cart" && (
        <div className="section">
          <h2>YOUR SHOPPING CART</h2>

          {cart.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              Your cart is empty.
            </p>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>

                    <p className="price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="quantity">
                    <button onClick={() => decrease(item.id)}>
                      -
                    </button>

                    <b>{item.quantity}</b>

                    <button onClick={() => increase(item.id)}>
                      +
                    </button>
                  </div>

                  <b>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </b>

                  <button onClick={() => removeItem(item.id)}>
                    REMOVE
                  </button>
                </div>
              ))}

              <h2>
                Total: ₹{total.toLocaleString("en-IN")}
              </h2>

              <div style={{ textAlign: "center" }}>
                <button onClick={checkout}>
                  PLACE ORDER
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* REGISTER PAGE */}
      {page === "register" && (
        <div className="form-box">
          <h2>CREATE ACCOUNT</h2>

          <form onSubmit={register}>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password (minimum 6 characters)"
              value={form.password}
              onChange={e =>
                setForm({ ...form, password: e.target.value })
              }
              minLength={6}
              required
            />

            <button type="submit">
              REGISTER
            </button>
          </form>

          <p>
            Already have an account?{" "}
            <button onClick={() => setPage("login")}>
              LOGIN
            </button>
          </p>
        </div>
      )}

      {/* LOGIN PAGE */}
      {page === "login" && (
        <div className="form-box">
          <h2>LOGIN</h2>

          <form onSubmit={login}>
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={e =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            <p style={{ textAlign: "right" }}>
              <button
                type="button"
                onClick={() => setPage("forgot")}
                style={{
                  background: "none",
                  border: "none",
                  color: "#b08d57",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Forgot Password?
              </button>
            </p>

            <button type="submit">
              LOGIN
            </button>
          </form>

          <p>
            New customer?{" "}
            <button onClick={() => setPage("register")}>
              REGISTER
            </button>
          </p>
        </div>
      )}

      {/* FORGOT PASSWORD PAGE */}
      {page === "forgot" && (
        <div className="form-box">
          <h2>RESET PASSWORD</h2>

          <form onSubmit={forgotPassword}>
            <input
              type="email"
              placeholder="Registered Email Address"
              value={forgotEmail}
              onChange={e => setForgotEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              minLength={6}
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              minLength={6}
              required
            />

            <button type="submit">
              CHANGE PASSWORD
            </button>
          </form>

          <p>
            Remember your password?{" "}
            <button onClick={() => setPage("login")}>
              LOGIN
            </button>
          </p>
        </div>
      )}

      {/* ADDRESS PAGE */}
      {page === "address" && (
        <div className="form-box">
          <h2>DELIVERY ADDRESS</h2>

          {buyNowProduct ? (
            <>
              <h3>{buyNowProduct.name}</h3>

              <p className="price">
                Price: ₹{buyNowProduct.price.toLocaleString("en-IN")}
              </p>
            </>
          ) : (
            <>
              <h3>YOUR CART ITEMS</h3>

              {cart.map(item => (
                <p key={item.id}>
                  {item.name} × {item.quantity} = ₹
                  {(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              ))}
            </>
          )}

          <form onSubmit={confirmOrder}>
            <input
              placeholder="Full Name"
              value={addressForm.name}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  name: e.target.value
                })
              }
              required
            />

            <input
              type="tel"
              placeholder="Mobile Number (10 digits)"
              value={addressForm.mobile}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  mobile: e.target.value.replace(/\D/g, "").slice(0, 10)
                })
              }
              pattern="[0-9]{10}"
              minLength={10}
              maxLength={10}
              title="Please enter exactly 10 digit mobile number"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={addressForm.email}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  email: e.target.value
                })
              }
              required
            />

            <textarea
              placeholder="Full Address"
              value={addressForm.address}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  address: e.target.value
                })
              }
              required
            />

            <input
              placeholder="City"
              value={addressForm.city}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  city: e.target.value
                })
              }
              required
            />

            <input
              placeholder="State"
              value={addressForm.state}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  state: e.target.value
                })
              }
              required
            />

            <input
              placeholder="PIN Code"
              value={addressForm.pincode}
              onChange={e =>
                setAddressForm({
                  ...addressForm,
                  pincode: e.target.value
                })
              }
              required
            />

            <h3>
              Total Amount: ₹
              {(buyNowProduct ? buyNowProduct.price : total)
                .toLocaleString("en-IN")}
            </h3>

            <button type="submit">
              CONFIRM ORDER
            </button>

            <button
              type="button"
              onClick={() => {
                setBuyNowProduct(null);
                setPage("home");
              }}
            >
              CANCEL
            </button>
          </form>
        </div>
      )}

      {/* MY ORDERS PAGE */}
      {page === "myorders" && (
        <div className="section">
          <h2>MY CONFIRMED ORDERS</h2>

          {!user ? (
            <p style={{ textAlign: "center" }}>
              Please login to see your orders.
            </p>
          ) : (
            (() => {
              const myOrders = orders.filter(order =>
                (order.userEmail || order.email || "").toLowerCase() ===
                user.email.toLowerCase()
              );

              return myOrders.length === 0 ? (
                <p style={{ textAlign: "center" }}>
                  You have not placed any orders yet.
                </p>
              ) : (
                myOrders.slice().reverse().map(order => (
                  <div
                    className="admin-product"
                    key={order.id}
                    style={{
                      display: "block",
                      padding: "20px",
                      marginBottom: "20px"
                    }}
                  >
                    <h3>Order ID: {order.id}</h3>

                    <p><b>Order Date:</b> {order.date}</p>
                    <p><b>Mobile:</b> {order.mobile}</p>

                    <p>
                      <b>Delivery Address:</b> {order.address}, {order.city}, {order.state} - {order.pincode}
                    </p>

                    <h4>ORDERED PRODUCTS</h4>

                    {order.products.map((item, index) => (
                      <p key={index}>
                        {item.name} × {item.quantity} = ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    ))}

                    <h3>
                      Total Amount: ₹{order.total.toLocaleString("en-IN")}
                    </h3>

                    <p style={{ color: "green", fontWeight: "bold" }}>
                      Order {order.status}
                    </p>
                  </div>
                ))
              );
            })()
          )}
        </div>
      )}

      {/* ADMIN PAGE */}
      {page === "admin" && (
        <div className="section">
          <h2>ADMIN PANEL</h2>

          {user?.role !== "admin" ? (
            <h3 style={{ textAlign: "center" }}>
              Admin access required.
            </h3>
          ) : (
            <>
              {/* ADD PRODUCT */}
              <div className="form-box">
                <h2>ADD NEW PRODUCT</h2>

                <form onSubmit={addProduct}>
                  <input
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={e =>
                      setNewProduct({
                        ...newProduct,
                        name: e.target.value
                      })
                    }
                    required
                  />

                  <select
                    value={newProduct.category}
                    onChange={e =>
                      setNewProduct({
                        ...newProduct,
                        category: e.target.value
                      })
                    }
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Sports">Sports</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Price"
                    value={newProduct.price}
                    onChange={e =>
                      setNewProduct({
                        ...newProduct,
                        price: e.target.value
                      })
                    }
                    min="1"
                    required
                  />

                  <input
                    placeholder="Product Image URL"
                    value={newProduct.image}
                    onChange={e =>
                      setNewProduct({
                        ...newProduct,
                        image: e.target.value
                      })
                    }
                    required
                  />

                  <button type="submit">
                    ADD PRODUCT
                  </button>
                </form>
              </div>

              {/* MANAGE PRODUCTS */}
              <h2>MANAGE PRODUCTS</h2>

              {products.map(product => (
                <div className="admin-product" key={product.id}>
                  <div>
                    <b>{product.name}</b>

                    <p>
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <small>{product.category}</small>
                  </div>

                  <button onClick={() => deleteProduct(product.id)}>
                    DELETE
                  </button>
                </div>
              ))}

              {/* ALL REGISTERED USERS */}
              <h2 style={{ marginTop: "40px" }}>
                ALL REGISTERED USERS ({users.filter(u => u.role !== "admin").length})
              </h2>

              {users.filter(u => u.role !== "admin").length === 0 ? (
                <p style={{ textAlign: "center" }}>
                  No registered users yet.
                </p>
              ) : (
                users
                  .filter(u => u.role !== "admin")
                  .map((registeredUser, index) => {
                    const userOrders = orders.filter(order =>
                      (order.userEmail || order.email || "").toLowerCase() ===
                      registeredUser.email.toLowerCase()
                    );

                    return (
                      <div
                        className="admin-product"
                        key={registeredUser.email}
                        style={{
                          display: "block",
                          padding: "20px",
                          marginBottom: "15px"
                        }}
                      >
                        <h3>User {index + 1}</h3>

                        <p>
                          <b>Name:</b> {registeredUser.name}
                        </p>

                        <p>
                          <b>Account Email:</b> {registeredUser.email}
                        </p>

                        <p>
                          <b>Role:</b> {registeredUser.role}
                        </p>

                        <p>
                          <b>Total Orders:</b> {userOrders.length}
                        </p>
                      </div>
                    );
                  })
              )}

              {/* ALL ORDERS */}
              <h2 style={{ marginTop: "40px" }}>
                ALL CONFIRMED ORDERS ({orders.length})
              </h2>

              {orders.length === 0 ? (
                <p style={{ textAlign: "center" }}>
                  No orders received yet.
                </p>
              ) : (
                orders.slice().reverse().map(order => (
                  <div
                    className="admin-product"
                    key={order.id}
                    style={{
                      display: "block",
                      padding: "20px",
                      marginBottom: "20px"
                    }}
                  >
                    <h3>Order ID: {order.id}</h3>

                    <p>
                      <b>Customer:</b> {order.customer}
                    </p>

                    <p>
                      <b>Checkout Email:</b> {order.email}
                    </p>

                    <p>
                      <b>Login Account:</b> {order.userEmail || order.email}
                    </p>

                    <p>
                      <b>Mobile:</b> {order.mobile}
                    </p>

                    <p>
                      <b>Address:</b> {order.address},
                      {order.city}, {order.state} - {order.pincode}
                    </p>

                    <p>
                      <b>Order Date:</b> {order.date}
                    </p>

                    <h4>ORDERED PRODUCTS</h4>

                    {order.products.map((item, index) => (
                      <p key={index}>
                        {item.name} × {item.quantity} =
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    ))}

                    <h3>
                      Total Amount: ₹
                      {order.total.toLocaleString("en-IN")}
                    </h3>

                    <p style={{ color: "green", fontWeight: "bold" }}>
                      Order {order.status}
                    </p>
                  </div>
                ))
              )}

              {/* ALL CUSTOMER FEEDBACK */}
              <h2 style={{ marginTop: "40px" }}>
                CUSTOMER FEEDBACK ({feedbacks.length})
              </h2>

              {feedbacks.length === 0 ? (
                <p style={{ textAlign: "center" }}>
                  No feedback received yet.
                </p>
              ) : (
                feedbacks.slice().reverse().map(item => (
                  <div
                    className="admin-product"
                    key={item.id}
                    style={{
                      display: "block",
                      padding: "20px",
                      marginBottom: "15px"
                    }}
                  >
                    <h3>{item.name}</h3>

                    <p style={{ color: "#b08d57", fontSize: "20px" }}>
                      {"★".repeat(item.rating)}
                      {"☆".repeat(5 - item.rating)}
                    </p>

                    <p>{item.message}</p>

                    <small>{item.date}</small>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      )}

      {/* ABOUT PAGE */}
      {page === "about" && (
        <div className="section">
          <h2>ABOUT TIMEWORLD</h2>

          <div className="form-box">
            <h2>WELCOME TO TIMEWORLD</h2>

            <p>
              TIMEWORLD is a premium watch store where style,
              quality and elegance come together.
            </p>

            <p>
              We offer a beautiful collection of watches for
              men, women and sports lovers.
            </p>

            <h2>OUR MISSION</h2>

            <p>
              Our mission is to provide stylish, high-quality
              and affordable watches to every customer.
            </p>

            <h2>OUR VISION</h2>

            <p>
              Our vision is to become a trusted online watch
              shopping destination.
            </p>

            <h2>WHY CHOOSE TIMEWORLD?</h2>

            <p>✓ Premium Quality Watches</p>
            <p>✓ Affordable Prices</p>
            <p>✓ Easy Online Shopping</p>
            <p>✓ Secure Customer Accounts</p>
            <p>✓ Easy Order Management</p>

            <button onClick={() => setPage("collection")}>
              EXPLORE COLLECTION
            </button>
          </div>
        </div>
      )}

      {/* CONTACT PAGE */}
      {page === "contact" && (
        <div className="form-box">
          <h2>CONTACT US</h2>

          <p>
            Have a question? We would love to hear from you.
          </p>

          <form onSubmit={submitContact}>
            <input
              type="text"
              placeholder="Your Full Name"
              value={contactForm.name}
              onChange={e =>
                setContactForm({
                  ...contactForm,
                  name: e.target.value
                })
              }
              required
            />

            <input
              type="email"
              placeholder="Your Email Address"
              value={contactForm.email}
              onChange={e =>
                setContactForm({
                  ...contactForm,
                  email: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Subject"
              value={contactForm.subject}
              onChange={e =>
                setContactForm({
                  ...contactForm,
                  subject: e.target.value
                })
              }
              required
            />

            <textarea
              placeholder="Write Your Message"
              value={contactForm.message}
              onChange={e =>
                setContactForm({
                  ...contactForm,
                  message: e.target.value
                })
              }
              required
            />

            <button type="submit">
              SEND MESSAGE
            </button>
          </form>

          <h3>GET IN TOUCH</h3>

          
        </div>
      )}

      {/* FEEDBACK PAGE */}
      {page === "feedback" && (
        <div className="section">

          <div className="form-box">
            <h2>SHARE YOUR FEEDBACK</h2>

            <p>
              Thank you for shopping with TIMEWORLD!
            </p>

            <p>
              Your feedback helps us improve our services.
            </p>

            <form onSubmit={submitFeedback}>
              <input
                type="text"
                placeholder="Your Name"
                value={feedbackForm.name}
                onChange={e =>
                  setFeedbackForm({
                    ...feedbackForm,
                    name: e.target.value
                  })
                }
                required
              />

              <label>Rate Your Experience</label>

              <select
                value={feedbackForm.rating}
                onChange={e =>
                  setFeedbackForm({
                    ...feedbackForm,
                    rating: e.target.value
                  })
                }
              >
                <option value="5">★★★★★ - Excellent</option>
                <option value="4">★★★★ - Very Good</option>
                <option value="3">★★★ - Good</option>
                <option value="2">★★ - Average</option>
                <option value="1">★ - Poor</option>
              </select>

              <textarea
                placeholder="Write Your Feedback"
                value={feedbackForm.message}
                onChange={e =>
                  setFeedbackForm({
                    ...feedbackForm,
                    message: e.target.value
                  })
                }
                required
              />

              <button type="submit">
                SUBMIT FEEDBACK
              </button>
            </form>
          </div>

          <h2>CUSTOMER FEEDBACK</h2>

          {feedbacks.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              No feedback available yet.
            </p>
          ) : (
            feedbacks.slice().reverse().map(item => (
              <div
                className="admin-product"
                key={item.id}
                style={{
                  display: "block",
                  padding: "20px",
                  marginBottom: "15px"
                }}
              >
                <h3>{item.name}</h3>

                <p style={{
                  color: "#b08d57",
                  fontSize: "20px"
                }}>
                  {"★".repeat(item.rating)}
                  {"☆".repeat(5 - item.rating)}
                </p>

                <p>{item.message}</p>

                <small>{item.date}</small>
              </div>
            ))
          )}

        </div>
      )}

      {/* FOOTER */}
      <footer>
        <h2>
          <span>TIMEWORLD</span>
        </h2>

        <p>
          Premium Watches | Timeless Style
        </p>

        <p>2026 TIMEWORLD.</p>

        <div>
          <button onClick={() => setPage("about")}>
            ABOUT
          </button>

          <button onClick={() => setPage("contact")}>
            CONTACT
          </button>

          <button onClick={() => setPage("feedback")}>
            FEEDBACK
          </button>
        </div>
      </footer>

    </div>
  );
}

export default App;
