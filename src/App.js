import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Home from './components/Home'; // Home component is not used, so it's commented out
import LandingPage from './components/LandingPage'; // Import LandingPage
import About from './components/About';
import Contact from './components/Contact';
import CareerPathways from './components/CareerPathways';
import Colleges from './components/Colleges';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import PrivateRoute from './components/PrivateRoute';
import Roadmap from './components/Roadmap';
import SuccessStories from './components/SuccessStories'; // Import SuccessStories
import Dashboard from './components/Dashboard'; // Import Dashboard component
import More from './components/More'; // Import More component
import FAQs from './components/FAQs'; // Import FAQs component
import Header from './components/Header'; // Import Header
import Footer from './components/Footer'; // Import Footer
import Assessment from './components/Assessment/Assessment'; // Import Assessment
import CareerInterestQuiz from './components/CareerInterestQuiz'; // Import CareerInterestQuiz
import './App.css';

function App() {
  return (
    <Router>
      <div className='App'>
        <Header />
        <main>
          <Routes>
            <Route path='/' element={<LandingPage />} /> {/* Use LandingPage as the home component */}
            <Route path='/assessment' element={<Assessment />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/success-stories" element={<SuccessStories />} /> {/* Route for Success Stories */}
            <Route path="/dashboard" element={<Dashboard />} /> {/* Route for Dashboard */}
            <Route path="/more" element={<More />} /> {/* Route for More */}
            <Route path="/career-pathways" element={<CareerPathways />} /> {/* Route for Career Pathways */}
            <Route path="/faqs" element={<FAQs />} /> {/* Route for FAQs */}
            <Route path="/contact" element={<Contact />} /> {/* Route for Contact */}
            <Route path="/quiz" element={<CareerInterestQuiz />} /> {/* Route for Career Interest Quiz */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
