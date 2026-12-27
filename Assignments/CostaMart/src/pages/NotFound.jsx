import React from 'react'
import { Navigate } from 'react-router';

const NotFound = () => {
  return (
    <div>
      <h1>"404", "Page not found"</h1>
      <Navigate to={'/home'}/>
    </div>
  );
}

export default NotFound
