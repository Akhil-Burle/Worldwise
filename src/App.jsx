import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

import { CitiesProvider } from "./contexts/CitiesContext";
import { AuthProvider } from "./contexts/FakeAuthContext";
// import Homepage from "./pages/Homepage";
// import Product from "./pages/Product";
// import Pricing from "./pages/Pricing";
// import Login from "./pages/Login";
// import PageNotFound from "./pages/PageNotFound";
// import AppLayout from "./pages/AppLayout";

import ProtectedRoute from "./pages/ProtectedRoute";

import City from "./components/City/City";
import CityList from "./components/City/CityList";
import CountryList from "./components/Country/CountryList";
import Form from "./components/Form/Form";
import SpinnerFullPage from "./components/Spinner/SpinnerFullPage";

// dist/assets/index-DWrLqEbP.css   30.23 kB │ gzip:   5.03 kB
// dist/assets/index-B8D4HG2l.js   567.61 kB │ gzip: 166.94 kB

// LAZY LOADING!!
const Homepage = lazy(() => import("./pages/Homepage"));
const Product = lazy(() => import("./pages/Product"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Login = lazy(() => import("./pages/Login"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const AppLayout = lazy(() => import("./pages/AppLayout"));

function App() {
  return (
    <>
      {/* This h1 element will always stay in all pages!!!! */}
      {/* <h1>Hello!</h1> */}
      <CitiesProvider>
        <AuthProvider>
          <BrowserRouter>
            {/* For getting a loader when the different files are loaded */}
            <Suspense fallback={<SpinnerFullPage />}>
              <Routes>
                <Route index element={<Homepage />} />
                <Route path="product" element={<Product />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="login" element={<Login />} />
                {/* Nested routes */}
                {/* Using protected route, the whole app is rendered by the AppLayout! */}
                <Route
                  path="app"
                  element={
                    <ProtectedRoute>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  {/* Default route we define by using the index keyword, when there is nothing after app/ this below route will be displayed */}
                  {/* Kinda like a redirect, when we hit the index route, it redirects us to the cities route */}
                  <Route index element={<Navigate replace to="cities" />} />
                  <Route path="cities" element={<CityList />} />
                  {/* PARAMS!! */}
                  <Route path="cities/:id" element={<City />} />
                  <Route path="countries" element={<CountryList />} />
                  <Route path="form" element={<Form />} />
                </Route>
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </CitiesProvider>
    </>
  );
}

export default App;
