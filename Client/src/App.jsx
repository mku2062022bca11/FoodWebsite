import { useEffect, useState, createContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  southIndian,
  northIndian,
  Italian,
  American,
  Japanese,
  Desserts,
  iceCream,
} from "./assets/Data";
import Home from "./pages/Home";
import Loading from "./pages/Loading";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import Menu from "./pages/Menu";
import Error from "./pages/Error";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import Favorites from "./pages/Favorites";
import Orders from "./pages/Orders";
import ForgotPassword from "./components/ForgetPassword";

export const menuContext = createContext();
export const formContext = createContext();
export const alertContext = createContext();

function App() {
  const [page, setPage] = useState(true);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [alert, setAlert] = useState(false);
  // Removed unused cartItems state - using Redux for cart management
  // Load favorites from localStorage
  const loadFavoritesFromStorage = () => {
    try {
      const savedFavorites = localStorage.getItem('foodCourtFavorites');
      return savedFavorites ? JSON.parse(savedFavorites) : {};
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
      return {};
    }
  };

  // Load custom food items from localStorage
  const loadCustomFoodItemsFromStorage = () => {
    try {
      const savedCustomItems = localStorage.getItem('foodCourtCustomItems');
      return savedCustomItems ? JSON.parse(savedCustomItems) : {};
    } catch (error) {
      console.error('Error loading custom food items from localStorage:', error);
      return {};
    }
  };

  // Initialize menu with persisted favorites and custom items
  const initializeMenu = () => {
    const savedFavorites = loadFavoritesFromStorage();
    const savedCustomItems = loadCustomFoodItemsFromStorage();

    return {
      southIndian: [
        ...southIndian.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.southIndian?.[index] || false
        })),
        ...(savedCustomItems.southIndian || [])
      ],
      northIndian: [
        ...northIndian.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.northIndian?.[index] || false
        })),
        ...(savedCustomItems.northIndian || [])
      ],
      Italian: [
        ...Italian.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.Italian?.[index] || false
        })),
        ...(savedCustomItems.Italian || [])
      ],
      Japanese: [
        ...Japanese.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.Japanese?.[index] || false
        })),
        ...(savedCustomItems.Japanese || [])
      ],
      American: [
        ...American.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.American?.[index] || false
        })),
        ...(savedCustomItems.American || [])
      ],
      Desserts: [
        ...Desserts.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.Desserts?.[index] || false
        })),
        ...(savedCustomItems.Desserts || [])
      ],
      iceCream: [
        ...iceCream.map((item, index) => ({
          ...item,
          add: true,
          count: 1,
          like: savedFavorites.iceCream?.[index] || false
        })),
        ...(savedCustomItems.iceCream || [])
      ],
    };
  };

  const [menu, setMenu] = useState(initializeMenu);

  const handleAlert = () => {
    setAlert((prevState) =>
      prevState === true
        ? null
        : (setTimeout(() => {
            setAlert(false);
          }, 3000), true)
    );
  };

  // Save favorites to localStorage whenever menu changes
  useEffect(() => {
    const saveFavoritesToStorage = () => {
      try {
        const favorites = {
          southIndian: menu.southIndian?.map(item => item.like) || [],
          northIndian: menu.northIndian?.map(item => item.like) || [],
          Italian: menu.Italian?.map(item => item.like) || [],
          Japanese: menu.Japanese?.map(item => item.like) || [],
          American: menu.American?.map(item => item.like) || [],
          Desserts: menu.Desserts?.map(item => item.like) || [],
          iceCream: menu.iceCream?.map(item => item.like) || [],
        };
        localStorage.setItem('foodCourtFavorites', JSON.stringify(favorites));
      } catch (error) {
        console.error('Error saving favorites to localStorage:', error);
      }
    };

    saveFavoritesToStorage();
  }, [menu]);

  // Save custom food items to localStorage whenever menu changes
  useEffect(() => {
    const saveCustomItemsToStorage = () => {
      try {
        const customItems = {
          southIndian: menu.southIndian?.filter(item => !item.add) || [], // Items with add: false are custom
          northIndian: menu.northIndian?.filter(item => !item.add) || [],
          Italian: menu.Italian?.filter(item => !item.add) || [],
          Japanese: menu.Japanese?.filter(item => !item.add) || [],
          American: menu.American?.filter(item => !item.add) || [],
          Desserts: menu.Desserts?.filter(item => !item.add) || [],
          iceCream: menu.iceCream?.filter(item => !item.add) || [],
        };
        localStorage.setItem('foodCourtCustomItems', JSON.stringify(customItems));
      } catch (error) {
        console.error('Error saving custom food items to localStorage:', error);
      }
    };

    saveCustomItemsToStorage();
  }, [menu]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <menuContext.Provider value={{ menu, setMenu }}>
      <formContext.Provider value={{ form, setForm }}>
        <alertContext.Provider value={{ alert, handleAlert }}>
          <Router>
            <Routes>
              <Route path="/" element={page ? <Loading /> :<Signin />} />
              <Route path="/login" element={ <Login />} />
              <Route path="/home" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/account" element={<Account />} />
              <Route path="/Favorites" element={<Favorites />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/forget" element={<ForgotPassword/>}/>
              <Route path="*" element={<Error />} />
            </Routes>
          </Router>
        </alertContext.Provider>
      </formContext.Provider>
    </menuContext.Provider>
  );
}

export default App;
