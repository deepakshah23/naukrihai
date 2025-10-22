import "@mantine/core/styles.css";
import '@mantine/carousel/styles.css';
import '@mantine/tiptap/styles.css';
import '@mantine/dates/styles.css';
import "./App.css";

import { createTheme, Divider, MantineProvider } from "@mantine/core";
import HomePage from "./pages/HomePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Header from "./Header/Header";
import Footer from "./LandingPage/Footer";
import FindJob from "./pages/FindJob";
import FindTalent from "./pages/FindTalent";
import TalentProfilePage from "./pages/TalentProfilePage";
import PostJobPage from "./pages/PostJobPage";
import JobDescPage from "./pages/CompanyPage";
import JobApplication from "./pages/JobApplicationPage";
import AboutCompanyPage from "./pages/AboutCompanyPage";
import PostedJobPage from "./pages/PostedJobPage";
import JobHistoryPage from "./pages/JobHistoryPage";
import SignUpPage from "./pages/SignUpPage";
import UserProfilePage from "./pages/UserProfilePage";






export default function App() {
  const theme = createTheme({
    focusRing:"never",
    fontFamily:"poppins, sans-serif",
    primaryColor:"brightSun",
    primaryShade:4,
    colors: {
      "mineShaft": [  "#f6f6f6","#e7e7e7","#d1d1d1","#b0b0b0","#888888","#6d6d6d","#5d5d5d","#4f4f4f","#454545","#3d3d3d","#2d2d2d",],
      "brightSun": ["#fffbeb","#fff3c6","#ffe588","#ffd149","#ffbd20","#f99b07","#dd7302","#b75006","#943c0c","#7a330d","#461902",],
    }
  });
  return (
    <MantineProvider defaultColorScheme="dark" theme={theme}>
      
      <BrowserRouter>
      <div className="relative">
      <Header/>
      <Divider size="xs" mx='md'  />
      <Routes>
        <Route path="/Find-Jobs" element={<FindJob/>}/>
        <Route path="/Find-Talent" element={<FindTalent/>}/>
        <Route path="/talent-profile" element={<TalentProfilePage/>}/>
        <Route path="/company-page" element={<JobDescPage/>}/>
        <Route path="/job-application" element={<JobApplication/>}/>
        <Route path="/post-job" element={<PostJobPage/>}/>
        <Route path="/about-company" element={<AboutCompanyPage/>}/>
        <Route path="/posted-jobs" element={<PostedJobPage/>}/>
        <Route path="/job-history" element={<JobHistoryPage/>}/>
        <Route path="/signup" element={<SignUpPage/>}/>
        <Route path="/login" element={<SignUpPage/>}/>
        <Route path="/profile" element={<UserProfilePage/>}/>
        <Route path="*" element={<HomePage/>}/>
      </Routes>
      <Footer/>
      </div>
      </BrowserRouter>
      
    </MantineProvider>
  );
}
