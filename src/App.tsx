import React from 'react';
import Main from './pages/main/Main';
import Login from './pages/Login';
import Navbar from './Components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Post from './pages/post/createPost';

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />

      {/* Centered Content Area */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh"
        }}
      >
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/login' element={<Login />} />
          <Route path='/post' element={<Post />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;