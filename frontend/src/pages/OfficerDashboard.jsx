import { Link } from 'react-router-dom';

function OfficerDashboard() {
  return (
    <div className="officer-dashboard">
      <h1>Agriculture Officer Dashboard</h1>
      <p>Welcome to CropIntel Officer Portal!</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Farmers</h3>
          <p>View the total number of registered farmers.</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Farms</h3>
          <p>View registered farm information.</p>
        </div>

        <div className="dashboard-card">
          <h3>Pending Requests</h3>
          <p>View pending farmer requests.</p>
        </div>

        <div className="dashboard-card">
          <h3><Link to="/farmer-profile">Farmer Management</Link></h3>
          <p>Manage farmers and view their details.</p>
        </div>

        <div className="dashboard-card">
          <h3><Link to="/register">Add Farmer</Link></h3>
          <p>Register a new farmer.</p>
        </div>

        <div className="dashboard-card">
          <h3><Link to="/soil-data-entry">Enter Soil Information</Link></h3>
          <p>Enter and update farmer soil details.</p>
        </div>

        <div className="dashboard-card">
          <h3><Link to="/crop-recommendation">Crop Recommendations</Link></h3>
          <p>View crop recommendations for farmers.</p>
        </div>

        <div className="dashboard-card">
          <h3><Link to="/yield-prediction">Yield Predictions</Link></h3>
          <p>View estimated crop yields.</p>
        </div>

        <div className="dashboard-card">
          <h3><Link to="/telugu-advisory">Farming Support</Link></h3>
          <p>Provide agricultural guidance to farmers.</p>
        </div>
      </div>
    </div>
  );
}

export default OfficerDashboard;