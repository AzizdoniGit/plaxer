import React from 'react'
import "./Admin.scss"
import House from "../House/House"
import Slidebar from '../Slidebar/Slidebar'
import { Routes, Route, Navigate } from "react-router-dom";
import TeamsAdmin from "../Pages/Teams/TeamsAdmin"
import MatchesAdmin from "../Pages/Matches/MatchesAdmin"
import { isAdmin } from "../../auth"

// /admin/*  — routes inside are relative: /admin, /admin/teams, /admin/matches
const Admin = () => {
  if (!isAdmin()) {
    return <Navigate to="/login" replace state={{ needAdmin: true }} />
  }

  return (
    <div className='parent-admin'>
      <Slidebar />
      <div className='child-admin'>
        <Routes>
          <Route index element={<House />} />
          <Route path="teams" element={<TeamsAdmin />} />
          <Route path="matches" element={<MatchesAdmin />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default Admin
