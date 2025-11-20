import SignIn from "../pages/Auth/SignIn";
import Dashboard from "../pages/Dashboard/Dashboard";
import ProductList from "../pages/Products/ProductList";
import PromotionList from "../pages/Promotions/PromotionList";
import OrderList from "../pages/Orders/OrderList";
import * as urls from "./AppUrls";

const route = [
  {
    path: urls.SIGNIN,
    Element: SignIn,
    isIndexUrl: true,
    isProtected: false,
  },
  //PROTECTED ROUTES
  {
    path: urls.DASHBOARD,
    Element: Dashboard,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.PRODUCTS,
    Element: ProductList,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.PROMOTIONS,
    Element: PromotionList,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.ORDERS,
    Element: OrderList,
    isIndexUrl: false,
    isProtected: true,
  },
];

export default route;
