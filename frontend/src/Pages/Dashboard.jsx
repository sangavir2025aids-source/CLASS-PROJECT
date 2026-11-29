import React from 'react'
import API from '../components/formschema/api'

function Dashboard() {
  async function checkpoint() {
    const response = await API.get('/api/get')
    console.log(response.data)
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={checkpoint}>
        Get API Data
      </button>
    </div>
  )
}

export default Dashboard