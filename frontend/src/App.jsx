import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./components/AuthContext";
import { LanguageProvider } from "./components/LanguageContext";
import Navbar from "./components/Navbar";
import BookingButton from "./components/BookingButton";


import Home from "./pages/Home";
import CanhQuan from "./pages/CanhQuan";
import AmThuc from "./pages/AmThuc";
import LuuTru from "./pages/LuuTru";
import FeedbackSection from "./pages/FeedbackSection";
import ContactPage from "./pages/ContactPage";
import NewsPage from "./pages/NewsPage";


import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";


import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import MyBooking from "./pages/MyBooking";
import AdminBooking from "./pages/AdminBooking";
import AdminRoomBooking from "./pages/AdminRoomBooking";
import AdminFoodBooking from "./pages/AdminFoodBooking";
import AdminFeedback from "./pages/AdminFeedback";
import AdminContact from "./pages/AdminContact";

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Navbar />

          <div className="pt-20">
            <Routes>
            
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

         
              <Route path="/" element={<Home />} />
              <Route path="/canh-quan" element={<CanhQuan />} />
              <Route path="/tin-tuc" element={<NewsPage />} />
              <Route path="/luu-tru" element={<LuuTru />} />
              <Route path="/am-thuc" element={<AmThuc />} />
              <Route path="/uu-dai" element={<div>Ưu đãi</div>} />
              <Route path="/danh-gia" element={<FeedbackSection />} />
              <Route path="/lien-he" element={<ContactPage />} />

             
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-booking"
                element={
                  <ProtectedRoute>
                    <MyBooking />
                  </ProtectedRoute>
                }
              />

        
              <Route
                path="/admin/bookings"
                element={
                  <ProtectedRoute adminOnly>
                    <AdminBooking />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/rooms"
                element={
                  <ProtectedRoute adminOnly>
                    <AdminRoomBooking />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/foods"
                element={
                  <ProtectedRoute adminOnly>
                    <AdminFoodBooking />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/feedbacks"
                element={
                  <ProtectedRoute adminOnly>
                    <AdminFeedback />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/contacts"
                element={
                  <ProtectedRoute adminOnly>
                    <AdminContact />
                  </ProtectedRoute>
                }
              />
            </Routes>

            <BookingButton />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </AuthProvider>
  );
}
