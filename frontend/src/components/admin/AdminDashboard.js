import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  getDashboard,
  getCollectors,
  createCollector,
  deleteCollector,
  getRoutes,
  createRoute,
  getRequests,
  getUsers,
} from '../../services/api';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [collectors, setCollectors] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Forms
  const [showCollectorForm, setShowCollectorForm] = useState(false);
  const [showRouteForm, setShowRouteForm] = useState(false);
  const [collectorForm, setCollectorForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    assignedPincodes: '',
  });
  const [routeForm, setRouteForm] = useState({
    collectorId: '',
    pincode: '',
    dayOfWeek: 'Monday',
    time: '',
  });

  useEffect(() => {
    loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const loadDashboard = async () => {
    try {
      if (activeTab === 'dashboard') {
        const response = await getDashboard();
        setStats(response.data);
      } else if (activeTab === 'collectors') {
        const response = await getCollectors();
        setCollectors(response.data.collectors);
      } else if (activeTab === 'routes') {
        const response = await getRoutes();
        setRoutes(response.data.routes);
      } else if (activeTab === 'requests') {
        const response = await getRequests();
        setRequests(response.data.requests);
      } else if (activeTab === 'users') {
        const response = await getUsers();
        setUsers(response.data.users);
      }
    } catch (err) {
      console.error('Failed to load data:', err);
    }
  };

  const handleCreateCollector = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const pincodes = collectorForm.assignedPincodes
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p);
      await createCollector({
        ...collectorForm,
        assignedPincodes: pincodes,
      });
      setCollectorForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        assignedPincodes: '',
      });
      setShowCollectorForm(false);
      loadDashboard();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create collector');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRoute = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await createRoute(routeForm);
      setRouteForm({
        collectorId: '',
        pincode: '',
        dayOfWeek: 'Monday',
        time: '',
      });
      setShowRouteForm(false);
      loadDashboard();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create route');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCollector = async (id) => {
    if (!window.confirm('Are you sure you want to delete this collector?')) return;

    try {
      await deleteCollector(id);
      loadDashboard();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete collector');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Professional Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome, <span className="font-semibold text-gray-900">{user.email}</span></p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Professional Tabs */}
        <div className="mb-8">
          <div className="bg-white rounded-xl shadow-sm p-2 inline-flex space-x-2">
            {['dashboard', 'collectors', 'routes', 'requests', 'users'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="pro-card p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalUsers}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="pro-card p-6 border-l-4 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Requests</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalRequests}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="pro-card p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">This Week</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stats.requestsThisWeek}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="pro-card p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Completed</p>
                  <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Collectors Tab */}
        {activeTab === 'collectors' && (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Garbage Collectors</h2>
              <button
                onClick={() => setShowCollectorForm(!showCollectorForm)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>{showCollectorForm ? 'Cancel' : 'Add Collector'}</span>
              </button>
            </div>

            {showCollectorForm && (
              <div className="mb-6 pro-card p-6 animate-fadeIn">
                <h3 className="text-lg font-semibold mb-4">Create Collector</h3>
                {error && (
                  <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                  </div>
                )}
                <form onSubmit={handleCreateCollector}>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      placeholder="Name"
                      required
                      value={collectorForm.name}
                      onChange={(e) =>
                        setCollectorForm({ ...collectorForm, name: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      required
                      value={collectorForm.email}
                      onChange={(e) =>
                        setCollectorForm({ ...collectorForm, email: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      required
                      value={collectorForm.phone}
                      onChange={(e) =>
                        setCollectorForm({ ...collectorForm, phone: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      value={collectorForm.password}
                      onChange={(e) =>
                        setCollectorForm({ ...collectorForm, password: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Assigned Pincodes (comma-separated)"
                      required
                      value={collectorForm.assignedPincodes}
                      onChange={(e) =>
                        setCollectorForm({ ...collectorForm, assignedPincodes: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 font-semibold"
                  >
                    {loading ? 'Creating...' : 'Create Collector'}
                  </button>
                </form>
              </div>
            )}

            <div className="pro-card overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Pincodes
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {collectors.map((collector) => (
                    <tr key={collector._id}>
                      <td className="px-6 py-4 whitespace-nowrap">{collector.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{collector.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{collector.phone}</td>
                      <td className="px-6 py-4">
                        {collector.assignedPincodes?.join(', ')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleDeleteCollector(collector._id)}
                          className="flex items-center space-x-1 text-red-600 hover:text-red-800 font-medium transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Routes Tab */}
        {activeTab === 'routes' && (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Weekly Routes</h2>
              <button
                onClick={() => setShowRouteForm(!showRouteForm)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>{showRouteForm ? 'Cancel' : 'Add Route'}</span>
              </button>
            </div>

            {showRouteForm && (
              <div className="mb-6 pro-card p-6 animate-fadeIn">
                <h3 className="text-lg font-semibold mb-4">Create Route</h3>
                {error && (
                  <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                  </div>
                )}
                <form onSubmit={handleCreateRoute}>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <select
                      required
                      value={routeForm.collectorId}
                      onChange={(e) =>
                        setRouteForm({ ...routeForm, collectorId: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    >
                      <option value="">Select Collector</option>
                      {collectors.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Pincode"
                      required
                      value={routeForm.pincode}
                      onChange={(e) =>
                        setRouteForm({ ...routeForm, pincode: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                    <select
                      required
                      value={routeForm.dayOfWeek}
                      onChange={(e) =>
                        setRouteForm({ ...routeForm, dayOfWeek: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    >
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
                        (day) => (
                          <option key={day} value={day}>
                            {day}
                          </option>
                        )
                      )}
                    </select>
                    <input
                      type="text"
                      placeholder="Time (HH:MM)"
                      required
                      pattern="^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$"
                      value={routeForm.time}
                      onChange={(e) =>
                        setRouteForm({ ...routeForm, time: e.target.value })
                      }
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 font-semibold"
                  >
                    {loading ? 'Creating...' : 'Create Route'}
                  </button>
                </form>
              </div>
            )}

            <div className="pro-card overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Collector
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Pincode
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Day
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {routes.map((route) => (
                    <tr key={route._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {route.collectorId?.name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{route.pincode}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{route.dayOfWeek}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{route.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">All Requests</h2>
            <div className="pro-card overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Pincode
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Collector
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Created
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {requests.map((request) => (
                    <tr key={request._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {request.userId?.name || request.userName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{request.pincode}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            request.status === 'Picked'
                              ? 'bg-green-100 text-green-800'
                              : request.status === 'Accepted'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {request.collectorId?.name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(request.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">All Users</h2>
            <div className="pro-card overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Pincode
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{user.phone}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{user.pincode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

