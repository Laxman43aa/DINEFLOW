import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Cart from './components/Cart.jsx'
import Checkout from './components/Checkout.jsx'

function App() {
  const [activeCategory, setActiveCategory] = useState("Starters")
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const menuItems = [
    {
      id: 1,
      name: "Paneer Butter Masala",
      category: "Main Course",
      price: 249,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800",
      description: "Soft paneer cubes cooked in rich and creamy tomato gravy."
    },
    {
      id: 12,
      name: "Shahi Paneer",
      category: "Main Course",
      price: 269,
      image: "https://www.sanjanafeasts.co.uk/wp-content/uploads/2020/01/Restaurant-Style-Shahi-Paneer-720x540.jpg",
      description: "Soft paneer cubes cooked in a rich and creamy royal gravy."
    },
    {
      id: 13,
      name: "Dal Makhani",
      category: "Main Course",
      price: 229,
      image: "https://hospitalitycareerprofile.com/uploads/images/202605/image_1200x_69f871f680207.webp",
      description: "Slow-cooked black lentils enriched with butter and fresh cream."
    },
    {
      id: 14,
      name: "Palak Paneer",
      category: "Main Course",
      price: 249,
      image: "https://www.finedininglovers.com/sites/default/files/2026-02/palak-paneer.jpg",
      description: "Fresh spinach gravy cooked with soft paneer cubes."
    },
    {
      id: 15,
      name: "Kadai Paneer",
      category: "Main Course",
      price: 259,
      image: "https://image.cdn.shpy.in/474920/KadaiPaneer-1771759978294.png?format=webp&width=1200",
      description: "Paneer cooked with capsicum and freshly ground Indian spices."
    },
    {
      id: 16,
      name: "Malai Kofta",
      category: "Main Course",
      price: 279,
      image: "https://www.hotandcoolrestaurant.in/assets/malai_kofta-CMZoWclv.jpg",
      description: "Soft vegetable and paneer dumplings in creamy tomato gravy."
    },
    {
      id: 2,
      name: "Hyderabadi Biryani",
      category: "Rice & Biryani",
      price: 299,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800",
      description: "Aromatic basmati rice cooked with traditional Indian spices."
    },
    {
      id: 22,
      name: "Veg Dum Biryani",
      category: "Rice & Biryani",
      price: 249,
      image: "https://cdn.uengage.io/uploads/58941/image-4412-1766742961.jpeg",
      description: "Aromatic basmati rice layered with fresh vegetables and traditional spices."
    },
    {
      id: 23,
      name: "Paneer Biryani",
      category: "Rice & Biryani",
      price: 279,
      image: "https://tb-static.uber.com/prod/image-proc/processed_images/98ec53b0ca445b91000d08091802eda7/bc9c318a9c96996e2d990faf2b0c65f6.jpeg",
      description: "Flavorful basmati rice cooked with marinated paneer and biryani spices."
    },
    {
      id: 24,
      name: "Jeera Rice",
      category: "Rice & Biryani",
      price: 149,
      image: "https://adm.sakunthalas.com/Dynamic/Products/130/Images/H3.JEERARICE.jpg",
      description: "Fluffy basmati rice tempered with cumin seeds and aromatic ghee."
    },
    {
      id: 25,
      name: "Veg Pulao",
      category: "Rice & Biryani",
      price: 189,
      image: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/ivdse6ilbfpczq1qxgcn",
      description: "Delicious basmati rice cooked with seasonal vegetables and mild spices."
    },
    {
      id: 26,
      name: "Kashmiri Pulao",
      category: "Rice & Biryani",
      price: 229,
      image: "https://adm.sakunthalas.com/Dynamic/Products/132/Images/1H5.KashmiriPulao.jpg",
      description: "Fragrant rice prepared with dry fruits, nuts and aromatic spices."
    },
    {
      id: 3,
      name: "Paneer Tikka",
      category: "Starters",
      price: 199,
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800",
      description: "Delicious paneer pieces marinated with Indian spices."
    },
    {
      id: 7,
      name: "Hara Bhara Kebab",
      category: "Starters",
      price: 179,
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/4/15/f3267d45-797c-4723-8204-86e560889f77_2fabd86b-fdc4-437f-996a-d2fec4b30df3.jpg",
      description: "Healthy spinach and vegetable kebabs with aromatic spices."
    },
    {
      id: 8,
      name: "Veg Spring Rolls",
      category: "Starters",
      price: 159,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      description: "Crispy rolls stuffed with delicious seasoned vegetables."
    },
    {
      id: 9,
      name: "Crispy Corn",
      category: "Starters",
      price: 149,
      image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=800",
      description: "Crunchy golden corn tossed with herbs and spices."
    },
    {
      id: 10,
      name: "Cheese Balls",
      category: "Starters",
      price: 189,
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800",
      description: "Golden fried cheese bites with a creamy cheesy center."
    },
    {
      id: 11,
      name: "Veg Manchurian",
      category: "Starters",
      price: 199,
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
      description: "Vegetable dumplings tossed in a flavorful Indo-Chinese sauce."
    },
    {
      id: 4,
      name: "Butter Naan",
      category: "Indian Breads",
      price: 49,
      image: "https://images.pexels.com/photos/6183640/pexels-photo-6183640.jpeg",
      description: "Soft and delicious Indian bread topped with butter."
    },
    {
      id: 17,
      name: "Garlic Naan",
      category: "Indian Breads",
      price: 79,
      image: "https://154630363.cdn6.editmysite.com/uploads/1/5/4/6/154630363/LX2DJA7DAEGJRLN5YQOMJ7OP.png?optimize=medium&width=2400",
      description: "Soft tandoor-baked naan topped with garlic, butter and fresh coriander."
    },
    {
      id: 18,
      name: "Tandoori Roti",
      category: "Indian Breads",
      price: 39,
      image: "https://amarpunjabidhaba.com/uploads/products/Tandoori-Roti.jpg",
      description: "Traditional whole wheat roti baked in a clay tandoor."
    },
    {
      id: 19,
      name: "Lachha Paratha",
      category: "Indian Breads",
      price: 69,
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_240%2Ch_240/FOOD_CATALOG/IMAGES/CMS/2024/12/30/a849d8bb-473e-4c6e-8765-1c6a610ecaea_61328e8d-8f3e-47df-b289-1d35ea14dc0c.jpg",
      description: "Crispy and flaky layered Indian paratha cooked with butter."
    },
    {
      id: 20,
      name: "Aloo Paratha",
      category: "Indian Breads",
      price: 89,
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2026/1/19/28fb48f9-fe87-447c-b623-f5f9cfcd8b48_2e142958-9ab1-44c0-a89d-f1d0b0f4624e.jpg",
      description: "Golden stuffed paratha filled with spicy mashed potatoes."
    },
    {
      id: 21,
      name: "Amritsari Kulcha",
      category: "Indian Breads",
      price: 99,
      image: "https://www.clubmahindra.com/blog/images/Amritsari-Kulcha-resized.jpg",
      description: "Traditional Punjabi stuffed kulcha served with spicy chole."
    },
    {
      id: 5,
      name: "Gulab Jamun",
      category: "Desserts",
      price: 99,
      image: "https://images.pexels.com/photos/9198596/pexels-photo-9198596.jpeg",
      description: "Sweet and soft gulab jamun dipped in sugar syrup."
    },
    {
      id: 27,
      name: "Rasmalai",
      category: "Desserts",
      price: 129,
      image: "https://static.wixstatic.com/media/631137_f61f3ab0e8844976b95fdf3515d81c22~mv2.jpg/v1/fill/w_980%2Ch_1198%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Artboard%201%20%281%29.jpg",
      description: "Soft cottage cheese dumplings soaked in chilled saffron-flavoured milk."
    },
    {
      id: 28,
      name: "Gajar Ka Halwa",
      category: "Desserts",
      price: 119,
      image: "https://static.toiimg.com/thumb/msid-96700153%2Cimgsize-82392%2Cwidth-900%2Cheight-1200%2Cresizemode-6/96700153.jpg",
      description: "Traditional Indian carrot pudding prepared with milk, ghee and dry fruits."
    },
    {
      id: 29,
      name: "Chocolate Brownie",
      category: "Desserts",
      price: 149,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
      description: "Rich and fudgy chocolate brownie with a delicious chocolate flavour."
    },
    {
      id: 30,
      name: "Kulfi",
      category: "Desserts",
      price: 89,
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2024/12/13/a63405bd-d58f-49b4-b994-7d0413c90847_343a6783-94b3-4255-8d5d-069ff71626b8.png_compressed",
      description: "Creamy traditional Indian frozen dessert flavoured with cardamom and nuts."
    },
    {
      id: 31,
      name: "Jalebi",
      category: "Desserts",
      price: 79,
      image: "https://yadgarimages.s3.eu-north-1.amazonaws.com/59734612-580a-4ffc-98b3-dbc3c27db8c3_1D82B694-525C-4037-8AFD-5316A1440DDD.JPG",
      description: "Crispy golden spirals soaked in sweet aromatic sugar syrup."
    },
    {
      id: 6,
      name: "Mango Lassi",
      category: "Beverages",
      price: 89,
      image: "https://static.wixstatic.com/media/1a22d3_2ad83af717dc43a28b10e23538a6e88c~mv2.png/v1/fill/w_969%2Ch_918%2Cal_c%2Cq_90/1a22d3_2ad83af717dc43a28b10e23538a6e88c~mv2.png",
      description: "Refreshing mango lassi made with creamy yogurt."
    },
    {
      id: 32,
      name: "Cold Coffee",
      category: "Beverages",
      price: 129,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
      description: "Chilled creamy coffee blended with milk and rich coffee flavour."
    },
    {
      id: 33,
      name: "Masala Chai",
      category: "Beverages",
      price: 49,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_chai_served_in_two_earthen_kulhad_cups_on_tray.jpg",
      description: "Traditional Indian tea brewed with aromatic spices and fresh milk."
    },
    {
      id: 34,
      name: "Fresh Lime Soda",
      category: "Beverages",
      price: 79,
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/9/10/6b31bd37-a215-4298-b905-a0be7c2b6ac4_9e43b0a1-3ed8-4914-8080-7d0ee77ba060.jpg",
      description: "Refreshing lime drink mixed with soda, mint and a hint of salt."
    },
    {
      id: 35,
      name: "Strawberry Shake",
      category: "Beverages",
      price: 139,
      image: "https://www.okidokiasianmarket.com/cdn/shop/files/dc04df_09c892ac03ed4be3b17b71afcc2b24a0_mv2.jpg?v=1744776283&width=480",
      description: "Delicious creamy milkshake blended with fresh strawberry flavour."
    },
    {
      id: 36,
      name: "Badam Milk",
      category: "Beverages",
      price: 99,
      image: "https://restaurantindia.s3.ap-south-1.amazonaws.com/s3fs-public/inline-images/Badam%20Milk.jpg",
      description: "Rich milk flavoured with almonds, saffron and cardamom."
    }
  ]
  const addToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (cartItem) => cartItem.id === item.id
      )

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }

      return [...currentCart, { ...item, quantity: 1 }]
    })
  }
  const orderNow = (item) => {
    addToCart(item)
    setShowCart(true)
  }
  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }
  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    )
  }
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )
  const filteredItems =
    activeCategory === "All Items"
      ? menuItems
      : menuItems.filter(
        (item) => item.category === activeCategory
      )
  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setShowCart(true)}
      />
      {showCheckout ? (
        <Checkout
          cart={cart}
          onBack={() => {
            setShowCheckout(false)
            setShowCart(true)
          }}
        />
      ) : showCart ? (
        <Cart
          cart={cart}
          onBack={() => setShowCart(false)}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onCheckout={() => {
            setShowCart(false)
            setShowCheckout(true)
          }}
        />
      ) : (
        <>
          <section className="bg-[#fffdf7] px-6 py-16 md:py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

              {/* Left Content */}
              <div>
                <span className="mb-6 inline-block rounded-full bg-[#eaf0e8] px-5 py-2 text-sm font-semibold text-[#245b4c]">
                  ✦ Welcome to DineFlow
                </span>

                <h1 className="max-w-xl text-5xl font-bold leading-tight text-[#173f35] md:text-6xl">
                  Experience Food
                  <span className="text-[#d99a35]"> Like Never Before.</span>
                </h1>

                <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
                  Discover delicious flavors, explore our special menu and enjoy
                  an unforgettable dining experience with every bite.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  {/* Primary: Dot expands into warm cream background */}
                  <button
                    onClick={() =>
                      document.getElementById("explore-menu")?.scrollIntoView({
                        behavior: "smooth",
                      })
                    }
                    className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#173f35] bg-[#173f35] px-8 py-4 font-semibold text-white shadow-lg transition-shadow duration-300 hover:shadow-[0_12px_30px_-8px_rgba(23,63,53,0.45)] active:scale-[0.97]"
                  >
                    <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#f3ede2] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[45]" />

                    <span className="relative z-20 flex items-center gap-2 transition-all duration-300 group-hover:-translate-x-2 group-hover:text-[#173f35]">
                      Explore Menu
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </span>
                  </button>

                  {/* Secondary: Center split curtain fill */}
                  <button
                    onClick={() =>
                      document.getElementById("reservation")?.scrollIntoView({
                        behavior: "smooth",
                      })
                    }
                    className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#173f35] px-8 py-4 font-semibold text-[#173f35] transition-all duration-300 active:scale-[0.97]"
                  >
                    <span className="absolute inset-0 scale-x-0 rounded-full bg-[#173f35] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />

                    <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                      Book a Table
                    </span>
                  </button>
                </div>
                <div className="mt-12 flex items-center gap-8">
                  <div>
                    <h3 className="text-2xl font-bold text-[#173f35]">50+</h3>
                    <p className="text-sm text-gray-500">Special Dishes</p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#173f35]">4.9★</h3>
                    <p className="text-sm text-gray-500">Customer Rating</p>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="group relative">

                {/* Background Shadow Effect */}
                <div className="absolute inset-0 rounded-[40px] bg-[#173f35]/25 blur-2xl opacity-0 transition-all duration-500 group-hover:opacity-100"></div>

                {/* Existing Background Layer */}
                <div className="absolute -inset-4 rounded-[40px] bg-[#e9eee4]"></div>

                {/* Main Image */}
                <img
                  src="https://media.indulgexpress.com/indulgexpress/2025-08-06/86tpbmjm/GShhpOaoAAFKv.jpg"
                  alt="Delicious restaurant food"
                  className="relative h-[380px] w-full rounded-[32px] object-cover shadow-xl transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:shadow-2xl md:h-[520px]"
                />

                {/* Speciality Card */}
                <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-sm">
                  <p className="text-sm text-gray-500">Our Speciality</p>
                  <h3 className="mt-1 text-lg font-bold text-[#173f35]">
                    Fresh & Delicious
                  </h3>
                </div>

              </div>


            </div>
          </section>
          {/* Popular Dishes Section */}
          <section id="menu" className="bg-[#f8f6ef] px-6 py-20">
            <div className="mx-auto max-w-7xl">

              <div className="mb-12 text-center">
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Our Special Menu
                </span>

                <h2 className="mt-3 text-4xl font-bold text-[#173f35]">
                  Popular Indian Dishes
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-gray-600">
                  Explore our delicious selection of authentic Indian flavours.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                {/* Dish 1 */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800"
                    alt="Paneer Butter Masala"
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#173f35]">
                      Paneer Butter Masala
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Soft paneer cubes in rich and creamy tomato gravy.
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xl font-bold text-[#d99a35]">₹249</span>

                      <button
                        onClick={() =>
                          orderNow({
                            id: 101,
                            name: "Paneer Butter Masala",
                            price: 249,
                            image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800",
                          })
                        }
                        className="rounded-full bg-[#173f35] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#245b4c] cursor-pointer"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dish 2 */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800"
                    alt="Hyderabadi Biryani"
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#173f35]">
                      Hyderabadi Biryani
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Aromatic rice cooked with traditional Indian spices.
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xl font-bold text-[#d99a35]">₹299</span>

                      <button
                        onClick={() =>
                          orderNow({
                            id: 102,
                            name: "Hyderabadi Biryani",
                            price: 299,
                            image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800",
                          })
                        }
                        className="rounded-full bg-[#173f35] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#245b4c] cursor-pointer"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dish 3 */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800"
                    alt="Masala Dosa"
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#173f35]">
                      Masala Dosa
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Crispy dosa served with delicious chutneys and sambar.
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xl font-bold text-[#d99a35]">₹149</span>

                      <button
                        onClick={() =>
                          orderNow({
                            id: 103,
                            name: "Masala Dosa",
                            price: 149,
                            image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800",
                          })
                        }
                        className="rounded-full bg-[#173f35] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#245b4c] cursor-pointer"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
          {/* Explore Our Menu Section */}
          <section
            id="explore-menu"
            className="scroll-mt-24 bg-[#fffdf7] px-6 py-20"
          >
            <div className="mx-auto max-w-7xl">

              {/* Section Heading */}
              <div className="mb-12 text-center">
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Discover Our Menu
                </span>

                <h2 className="mt-3 text-4xl font-bold text-[#173f35]">
                  Explore Our Menu
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-gray-600">
                  From authentic Indian starters to delicious desserts,
                  discover something special for every taste.
                </p>
              </div>

              {/* Food Categories */}
              <div className="mb-12 flex flex-wrap justify-center gap-4">

                <button
                  onClick={() => setActiveCategory("All Items")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "All Items"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  All Items
                </button>
                <button
                  onClick={() => setActiveCategory("Starters")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "Starters"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  Starters
                </button>
                <button
                  onClick={() => setActiveCategory("Main Course")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "Main Course"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  Main Course
                </button>

                <button
                  onClick={() => setActiveCategory("Rice & Biryani")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "Rice & Biryani"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  Rice & Biryani
                </button>

                <button
                  onClick={() => setActiveCategory("Desserts")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "Desserts"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  Desserts
                </button>
                <button
                  onClick={() => setActiveCategory("Indian Breads")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "Indian Breads"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  Indian Breads
                </button>

                <button
                  onClick={() => setActiveCategory("Beverages")}
                  className={`cursor-pointer rounded-full border px-7 py-3 font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${activeCategory === "Beverages"
                    ? "border-[#173f35] bg-[#173f35] text-white shadow-lg"
                    : "border-[#e5e1d6] text-gray-600 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white"
                    }`}
                >
                  Beverages
                </button>

              </div>
              {/* Menu Cards */}
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-64 w-full object-cover"
                    />

                    <div className="p-6">

                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-bold text-[#173f35]">
                          {item.name}
                        </h3>

                        <span className="font-bold text-[#d99a35]">
                          ₹{item.price}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-gray-500">
                        {item.description}
                      </p>

                      <button
                        onClick={() => addToCart(item)}
                        className="mt-5 w-full cursor-pointer rounded-full bg-[#173f35] py-3 font-semibold text-white transition duration-300 hover:bg-[#245b4c]"
                      >
                        Add to Cart +
                      </button>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </section>
          {/* About Restaurant Section */}
          <section
            id="about"
            className="scroll-mt-24 bg-[#fffdf7] px-6 py-20"
          >
            <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

              {/* Restaurant Image */}
              <div className="group relative">
                {/* Background Shadow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-[#173f35]/20 blur-2xl opacity-0 transition-all duration-500 group-hover:opacity-100"></div>

                {/* Restaurant Image */}
                <img
                  src="https://www.restroworks.com/blog/wp-content/uploads/2025/07/Cost-of-Opening-a-Restaurant-in-India.webp"
                  alt="Indian Restaurant Interior"
                  loading="lazy"
                  className="relative h-[420px] w-full rounded-3xl object-cover shadow-xl transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:shadow-2xl"
                />
              </div>
              {/* About Content */}
              <div>
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  About Our Restaurant
                </span>

                <h2 className="mt-4 text-4xl font-bold leading-tight text-[#173f35] md:text-5xl">
                  Bringing People Together Through Great Food.
                </h2>

                <p className="mt-6 leading-relaxed text-gray-600">
                  At DineFlow, we believe that great food creates unforgettable
                  memories. Our passion for authentic Indian flavours, fresh
                  ingredients and exceptional hospitality makes every meal special.
                </p>

                <p className="mt-4 leading-relaxed text-gray-600">
                  From traditional Indian favourites to delicious modern creations,
                  we bring you a dining experience worth remembering.
                </p>

                {/* Highlights */}
                <div className="mt-8 grid grid-cols-2 gap-6">

                  <div>
                    <h3 className="text-3xl font-bold text-[#173f35]">10+</h3>
                    <p className="mt-2 text-sm text-gray-500">Years of Experience</p>
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold text-[#173f35]">50+</h3>
                    <p className="mt-2 text-sm text-gray-500">Delicious Dishes</p>
                  </div>

                </div>

                <button className="group relative mt-9 cursor-pointer overflow-hidden rounded-full bg-[#173f35] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 [perspective:600px] hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                  <span className="block transition-transform duration-500 [transform-origin:top] group-hover:[transform:rotateX(90deg)_translateY(-100%)]">
                    Discover More →
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center bg-[#d99a35] text-[#173f35] transition-transform duration-500 [transform-origin:bottom] [transform:rotateX(-90deg)_translateY(100%)] group-hover:[transform:rotateX(0deg)_translateY(0)]">
                    Explore Menu →
                  </span>
                </button>

              </div>
            </div>
          </section>
          {/* Special Offers Section */}
          <section
            id="offers"
            className="bg-[#f8f6ef] px-6 py-20"
          >
            <div className="mx-auto max-w-7xl">

              {/* Section Heading */}
              <div className="mb-12 text-center">
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Special Deals
                </span>

                <h2 className="mt-4 text-4xl font-bold text-[#173f35] md:text-5xl">
                  Exclusive Offers Just For You
                </h2>

                <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-500">
                  Enjoy delicious food with amazing deals. Treat yourself
                  to your favourite dishes at special prices.
                </p>
              </div>

              {/* Offer Cards */}
              <div className="grid gap-8 md:grid-cols-3">

                {/* Offer 1 */}
                <div className="relative overflow-hidden rounded-3xl bg-[#173f35] p-8 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <span className="rounded-full bg-[#d99a35] px-4 py-2 text-sm font-bold text-[#173f35]">
                    FIRST ORDER
                  </span>

                  <h3 className="mt-8 text-4xl font-bold">
                    20% OFF
                  </h3>

                  <p className="mt-3 text-lg font-semibold">
                    On Your First Order
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Get 20% discount on your first delicious meal with DineFlow.
                  </p>

                  <div className="mt-6 inline-block rounded-xl border border-dashed border-white/50 px-5 py-3 font-bold tracking-widest">
                    WELCOME20
                  </div>

                  <a
                    href="#explore-menu"
                    className="mt-8 block w-fit rounded-full bg-[#d99a35] px-6 py-3 font-semibold text-[#173f35] transition duration-300 hover:bg-white"
                  >
                    Order Now →
                  </a>
                </div>

                {/* Offer 2 */}
                <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <span className="rounded-full bg-[#eaf0e8] px-4 py-2 text-sm font-bold text-[#173f35]">
                    SPECIAL COMBO
                  </span>

                  <h3 className="mt-8 text-4xl font-bold text-[#173f35]">
                    BUY 1 GET 1
                  </h3>

                  <p className="mt-3 text-lg font-semibold text-[#d99a35]">
                    On Selected Starters
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-gray-500">
                    Double the taste and double the happiness with our selected starters.
                  </p>

                  <div className="mt-6 text-5xl">
                    🍽️
                  </div>

                  <a
                    href="#explore-menu"
                    className="mt-8 block w-fit rounded-full bg-[#173f35] px-6 py-3 font-semibold text-white transition duration-300 hover:bg-[#245b4c]"
                  >
                    Order Now →
                  </a>
                </div>

                {/* Offer 3 */}
                <div className="relative overflow-hidden rounded-3xl bg-[#eaf0e8] p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <span className="rounded-full bg-[#d99a35] px-4 py-2 text-sm font-bold text-[#173f35]">
                    LIMITED OFFER
                  </span>

                  <h3 className="mt-8 text-4xl font-bold text-[#173f35]">
                    FREE DELIVERY
                  </h3>

                  <p className="mt-3 text-lg font-semibold text-[#d99a35]">
                    On Orders Above ₹499
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    Order more of your favourite food and enjoy free delivery.
                  </p>

                  <div className="mt-6 text-5xl">
                    🛵
                  </div>

                  <a
                    href="#explore-menu"
                    className="mt-8 block w-fit rounded-full bg-[#173f35] px-6 py-3 font-semibold text-white transition duration-300 hover:bg-[#245b4c]"
                  >
                    Order Now →
                  </a>
                </div>

              </div>
            </div>
          </section>
          {/* Customer Reviews Section */}
          <section
            id="reviews"
            className="bg-[#fffdf7] px-6 py-20"
          >
            <div className="mx-auto max-w-7xl">

              {/* Section Heading */}
              <div className="mb-14 text-center">
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Customer Testimonials
                </span>

                <h2 className="mt-4 text-4xl font-bold text-[#173f35] md:text-5xl">
                  What Our Customers Say
                </h2>

                <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-500">
                  Our customers are our biggest inspiration. Discover what
                  makes their DineFlow experience special.
                </p>
              </div>

              {/* Review Cards */}
              <div className="grid gap-8 md:grid-cols-3">

                {/* Review 1 */}
                <div className="rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="text-2xl tracking-widest text-[#d99a35]">
                    ★★★★★
                  </div>

                  <p className="mt-6 leading-relaxed text-gray-600">
                    "Amazing food and wonderful service! The Paneer Butter
                    Masala was absolutely delicious. I will definitely order again."
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <img
                      src="https://i.pravatar.cc/100?img=12"
                      alt="Rahul Sharma"
                      className="h-14 w-14 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-bold text-[#173f35]">
                        Rahul Sharma
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Regular Customer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Review 2 */}
                <div className="rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="text-2xl tracking-widest text-[#d99a35]">
                    ★★★★★
                  </div>

                  <p className="mt-6 leading-relaxed text-gray-600">
                    "The food quality is excellent and the ordering experience
                    is so smooth. Everything arrived fresh and perfectly packed."
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <img
                      src="https://i.pravatar.cc/100?img=47"
                      alt="Priya Verma"
                      className="h-14 w-14 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-bold text-[#173f35]">
                        Priya Verma
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Happy Customer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Review 3 */}
                <div className="rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="text-2xl tracking-widest text-[#d99a35]">
                    ★★★★★
                  </div>

                  <p className="mt-6 leading-relaxed text-gray-600">
                    "A perfect place for delicious Indian food. Great variety,
                    reasonable prices and a fantastic overall experience."
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <img
                      src="https://i.pravatar.cc/100?img=33"
                      alt="Amit Singh"
                      className="h-14 w-14 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-bold text-[#173f35]">
                        Amit Singh
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Food Lover
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
          {/* Table Reservation Section */}
          <section
            id="reservation"
            className="bg-[#f8f6ef] px-6 py-20"
          >
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

              {/* Left Content */}
              <div>
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Book Your Experience
                </span>

                <h2 className="mt-4 text-4xl font-bold leading-tight text-[#173f35] md:text-5xl">
                  Reserve Your Table & Enjoy Every Moment.
                </h2>

                <p className="mt-6 leading-relaxed text-gray-600">
                  Planning a special dinner or a family gathering?
                  Reserve your table at DineFlow and enjoy delicious
                  food with unforgettable hospitality.
                </p>

                <div className="mt-8 space-y-5">

                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf0e8] text-xl">
                      📍
                    </span>
                    <div>
                      <h3 className="font-bold text-[#173f35]">Our Location</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Mathura, Uttar Pradesh, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf0e8] text-xl">
                      🕒
                    </span>
                    <div>
                      <h3 className="font-bold text-[#173f35]">Opening Hours</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Monday – Sunday | 10:00 AM – 11:00 PM
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Reservation Form */}
              <div className="rounded-3xl bg-white p-8 shadow-lg md:p-10">

                <h3 className="mb-8 text-2xl font-bold text-[#173f35]">
                  Book a Table
                </h3>

                <form className="grid gap-5 sm:grid-cols-2">

                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35] sm:col-span-2"
                  />

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#173f35]">
                      Reservation Date
                    </label>
                    <input
                      type="date"
                      className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#173f35]">
                      Reservation Time
                    </label>
                    <input
                      type="time"
                      className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#173f35]">
                      Number of Guests
                    </label>

                    <select
                      defaultValue=""
                      className="w-full cursor-pointer rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    >
                      <option value="" disabled>Select Guests</option>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="7+">7+ Guests</option>
                    </select>
                  </div>

                  <textarea
                    rows="3"
                    placeholder="Special Request (Optional)"
                    className="resize-none rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35] sm:col-span-2"
                  />

                  <button
                    type="button"
                    className="w-full cursor-pointer rounded-full bg-[#173f35] py-4 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#245b4c] hover:shadow-lg sm:col-span-2"
                  >
                    Confirm Reservation →
                  </button>

                </form>
              </div>

            </div>
          </section>
          {/* Food Gallery Section */}
          <section
            id="gallery"
            className="bg-[#fffdf7] px-6 py-20"
          >
            <div className="mx-auto max-w-7xl">

              {/* Section Heading */}
              <div className="mb-12 text-center">
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Our Food Moments
                </span>

                <h2 className="mt-4 text-4xl font-bold text-[#173f35] md:text-5xl">
                  A Feast For Your Eyes
                </h2>

                <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-500">
                  Explore our delicious creations and discover the flavours
                  that make every DineFlow experience special.
                </p>
              </div>

              {/* Gallery Grid */}
              <div className="grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                {/* Image 1 */}
                <div className="group relative overflow-hidden rounded-3xl lg:col-span-2 lg:row-span-2">
                  <img
                    src="https://b.zmtcdn.com/data/pictures/2/22561902/177168533023adb45a-6677-474b-8575-fdb1a833c6ec.jpg"
                    alt="Indian food platter with paneer tikka and biryani"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                </div>

                {/* Image 2 */}
                <div className="group relative overflow-hidden rounded-3xl">
                  <img
                    src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/RX_THUMBNAIL/IMAGES/VENDOR/2026/4/24/f839b19d-9360-4c7f-80a3-43a5f97c5f04_1133701.jpg"
                    alt="Indian biryani and paneer tikka feast"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                </div>

                {/* Image 3 */}
                <div className="group relative overflow-hidden rounded-3xl">
                  <img
                    src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,e_grayscale,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/12/13/f1b4f198-0689-42dc-a026-88fe52045375_e8f7719e-06ba-4778-a0b8-3e206790a805.jpg"
                    alt="Traditional Indian vegetarian thali"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                </div>

                {/* Image 4 */}
                <div className="group relative overflow-hidden rounded-3xl">
                  <img
                    src="https://s3-ap-southeast-1.amazonaws.com/getz-prod/d68ca88c-94b4-40ec-9a5b-9f337924e7ab/795888177_PaneerTikkaSet.jpg"
                    alt="Paneer tikka with rice and naan"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                </div>

                {/* Image 5 */}
                <div className="group relative overflow-hidden rounded-3xl">
                  <img
                    src="https://rs-menus-api.roocdn.com/images/f37211e0-ab43-4f7e-a848-348bddeeb890/image.jpeg?fit=crop&height=630&width=1200"
                    alt="Indian curry biryani and naan feast"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                </div>

              </div>
            </div>
          </section>
          {/* Contact Us Section */}
          <section
            id="contact"
            className="bg-[#f8f6ef] px-6 py-20"
          >
            <div className="mx-auto max-w-7xl">

              {/* Section Heading */}
              <div className="mb-14 text-center">
                <span className="font-semibold uppercase tracking-widest text-[#d99a35]">
                  Get In Touch
                </span>

                <h2 className="mt-4 text-4xl font-bold text-[#173f35] md:text-5xl">
                  We'd Love To Hear From You
                </h2>

                <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-500">
                  Have a question, suggestion or feedback? Feel free to
                  contact us. We're always happy to help.
                </p>
              </div>

              <div className="grid gap-10 lg:grid-cols-2">

                {/* Contact Information */}
                <div className="rounded-3xl bg-[#173f35] p-8 text-white md:p-10">

                  <h3 className="text-3xl font-bold">
                    Contact Information
                  </h3>

                  <p className="mt-4 leading-relaxed text-white/70">
                    Reach out to us for reservations, food orders or any
                    questions about DineFlow.
                  </p>

                  <div className="mt-10 space-y-8">

                    {/* Location */}
                    <div className="flex items-center gap-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                        📍
                      </span>
                      <div>
                        <h4 className="font-bold">Our Location</h4>
                        <p className="mt-1 text-sm text-white/70">
                          Mathura, Uttar Pradesh, India
                        </p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                        📞
                      </span>
                      <div>
                        <h4 className="font-bold">Phone Number</h4>
                        <p className="mt-1 text-sm text-white/70">
                          +91 98765 43210
                        </p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                        ✉️
                      </span>
                      <div>
                        <h4 className="font-bold">Email Address</h4>
                        <p className="mt-1 text-sm text-white/70">
                          hello@dineflow.com
                        </p>
                      </div>
                    </div>

                    {/* Opening Hours */}
                    <div className="flex items-center gap-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                        🕒
                      </span>
                      <div>
                        <h4 className="font-bold">Opening Hours</h4>
                        <p className="mt-1 text-sm text-white/70">
                          Monday – Sunday | 10 AM – 11 PM
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Contact Form */}
                <div className="rounded-3xl bg-white p-8 shadow-lg md:p-10">

                  <h3 className="mb-8 text-3xl font-bold text-[#173f35]">
                    Send Us A Message
                  </h3>

                  <form className="space-y-5">

                    <input
                      type="text"
                      placeholder="Your Full Name"
                      className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    />

                    <input
                      type="email"
                      placeholder="Your Email Address"
                      className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    />

                    <input
                      type="text"
                      placeholder="Subject"
                      className="w-full rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    />

                    <textarea
                      rows="5"
                      placeholder="Write Your Message..."
                      className="w-full resize-none rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none transition focus:border-[#173f35]"
                    />

                    <button
                      type="button"
                      className="w-full cursor-pointer rounded-full bg-[#173f35] py-4 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#245b4c] hover:shadow-lg"
                    >
                      Send Message →
                    </button>

                  </form>
                </div>

              </div>
            </div>
          </section>
          {/* Footer Section */}
          <footer className="bg-[#173f35] px-6 pt-16 text-white">

            <div className="mx-auto grid max-w-7xl gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">

              {/* Brand Information */}
              <div>
                <a href="#" className="text-3xl font-bold tracking-tight">
                  DineFlow<span className="text-[#d99a35]">.</span>
                </a>

                <p className="mt-5 max-w-xs leading-relaxed text-white/70">
                  Smart Dining. Seamless Experience.
                  Enjoy delicious Indian food, convenient online ordering
                  and unforgettable dining moments.
                </p>

                {/* Social Media */}
                <div className="mt-7 flex gap-4">
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:bg-[#d99a35] hover:text-[#173f35]"
                  >
                    f
                  </a>

                  <a
                    href="#"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:bg-[#d99a35] hover:text-[#173f35]"
                  >
                    ◎
                  </a>

                  <a
                    href="#"
                    aria-label="YouTube"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:bg-[#d99a35] hover:text-[#173f35]"
                  >
                    ▶
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-xl font-bold">Quick Links</h3>

                <ul className="mt-6 space-y-4 text-white/70">
                  <li>
                    <a href="#" className="transition hover:text-[#d99a35]">Home</a>
                  </li>
                  <li>
                    <a href="#about" className="transition hover:text-[#d99a35]">About Us</a>
                  </li>
                  <li>
                    <a href="#menu" className="transition hover:text-[#d99a35]">Popular Dishes</a>
                  </li>
                  <li>
                    <a href="#explore-menu" className="transition hover:text-[#d99a35]">Explore Menu</a>
                  </li>
                  <li>
                    <a href="#gallery" className="transition hover:text-[#d99a35]">Gallery</a>
                  </li>
                  <li>
                    <a href="#contact" className="transition hover:text-[#d99a35]">Contact Us</a>
                  </li>
                </ul>
              </div>

              {/* Our Services */}
              <div>
                <h3 className="text-xl font-bold">Our Services</h3>

                <ul className="mt-6 space-y-4 text-white/70">
                  <li>
                    <a href="#explore-menu" className="transition hover:text-[#d99a35]">
                      Online Food Ordering
                    </a>
                  </li>
                  <li>
                    <a href="#reservation" className="transition hover:text-[#d99a35]">
                      Table Reservation
                    </a>
                  </li>
                  <li>
                    <a href="#offers" className="transition hover:text-[#d99a35]">
                      Special Offers
                    </a>
                  </li>
                  <li>
                    <a href="#reviews" className="transition hover:text-[#d99a35]">
                      Customer Reviews
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition hover:text-[#d99a35]">
                      Customer Support
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-bold">Contact Us</h3>

                <div className="mt-6 space-y-5 text-white/70">

                  <p className="flex items-start gap-3">
                    <span>📍</span>
                    Mathura, Uttar Pradesh, India
                  </p>

                  <p className="flex items-center gap-3">
                    <span>📞</span>
                    +91 98765 43210
                  </p>

                  <p className="flex items-center gap-3">
                    <span>✉️</span>
                    hello@dineflow.com
                  </p>

                  <p className="flex items-center gap-3">
                    <span>🕒</span>
                    10:00 AM – 11:00 PM
                  </p>

                </div>
              </div>

            </div>

            {/* Copyright */}
            <div className="border-t border-white/15 py-6 text-center">
              <p className="text-sm text-white/60">
                © 2026 DineFlow. All Rights Reserved.
              </p>

              <p className="mt-2 text-sm text-white/50">
                Crafted with ❤️ for food lovers.
              </p>
            </div>

          </footer>
        </>
      )
      }
    </>
  )
}

export default App