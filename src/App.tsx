import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LanguageProvider } from "@/lib/language-context";
import HomePage from "@/pages/home";
import MenPage from "@/pages/men";
import WomenPage from "@/pages/women";
import ProductPage from "@/pages/product";
import CartPage from "@/pages/cart";
import CheckoutPage from "@/pages/checkout";
import FavoritesPage from "@/pages/favorites";
import OffersPage from "@/pages/offers";
import LivraisonPage from "@/pages/livraison";
import RetoursPage from "@/pages/retours";
import ConfidentialitePage from "@/pages/confidentialite";
import ConditionsPage from "@/pages/conditions";
import ContactPage from "@/pages/contact";
import NotFoundPage from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/men" component={MenPage} />
      <Route path="/women" component={WomenPage} />
      <Route path="/product/:id" component={ProductPage} />
      <Route path="/cart" component={CartPage} />
      <Route path="/checkout" component={CheckoutPage} />
      <Route path="/favorites" component={FavoritesPage} />
      <Route path="/offers" component={OffersPage} />
      <Route path="/livraison" component={LivraisonPage} />
      <Route path="/retours" component={RetoursPage} />
      <Route path="/confidentialite" component={ConfidentialitePage} />
      <Route path="/conditions" component={ConditionsPage} />
      <Route path="/contact" component={ContactPage} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
