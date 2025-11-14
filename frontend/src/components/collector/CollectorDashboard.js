import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  getPendingRequests,
  acceptRequest,
  markAsPicked,
  getCollectorRoutes,
} from '../../services/api';

const CollectorDashboard = () => {
  const { user, logout } = useAuth();
  const [pendingRequests, setPendingRequests] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState({});
  const [eta, setEta] = useState({});

  useEffect(() => {
    loadPendingRequests();
    loadRoutes();
    const interval = setInterval(loadPendingRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadPendingRequests = async () => {
    try {
      const response = await getPendingRequests();
      setPendingRequests(response.data.requests);
    } catch (err) {
      console.error('Failed to load requests:', err);
    }
  };

  const loadRoutes = async () => {
    try {
      const response = await getCollectorRoutes();
      setRoutes(response.data.routes);
    } catch (err) {
      console.error('Failed to load routes:', err);
    }
  };

  const handleAccept = async (requestId) => {
    setLoading({ ...loading, [requestId]: true });
    try {
      await acceptRequest(requestId, { eta: eta[requestId] || null });
      loadPendingRequests();
      setEta({ ...eta, [requestId]: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to accept request');
    } finally {
      setLoading({ ...loading, [requestId]: false });
    }
  };

  const handlePicked = async (requestId) => {
    setLoading({ ...loading, [requestId]: true });
    try {
      await markAsPicked(requestId);
      loadPendingRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark as picked');
    } finally {
      setLoading({ ...loading, [requestId]: false });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Professional Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Collector Dashboard</h1>
                <p className="text-sm text-gray-600">
                  Welcome, <span className="font-semibold text-gray-900">{user.name}</span>
                  <span className="mx-2">•</span>
                  <span className="text-green-600 font-medium">{user.assignedPincodes?.join(', ')}</span>
                </p>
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
        {/* Stats Card */}
        <div className="mb-8">
          <div className="pro-card p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Pending Pickup Requests</h2>
                <p className="text-green-100 mb-4">You have <span className="font-bold text-3xl">{pendingRequests.length}</span> pending request{pendingRequests.length !== 1 ? 's' : ''}</p>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Requests */}
          <div className="lg:col-span-2">
            <div className="pro-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Pending Requests</h2>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {pendingRequests.length}
                </span>
              </div>
              <div>
                {pendingRequests.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 font-medium">No pending requests</p>
                    <p className="text-sm text-gray-400 mt-1">New requests will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingRequests.map((request) => (
                      <div
                        key={request._id}
                        className="pro-card p-5 border-l-4 border-green-500 hover:border-green-600 transition-all"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-blue-600 font-bold text-sm">
                                  {(request.userId?.name || request.userName || 'U')[0].toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-gray-900">{request.userId?.name || request.userName}</p>
                                <p className="text-sm text-gray-600">
                                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                  </svg>
                                  {request.userId?.phone || request.userPhone}
                                </p>
                              </div>
                            </div>
                            <div className="mt-2 space-y-1">
                              <p className="text-sm text-gray-700">
                                <span className="font-medium">Pincode:</span> {request.pincode}
                              </p>
                              <p className="text-xs text-gray-500">
                                <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {new Date(request.createdAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 border border-yellow-200 rounded-full text-xs font-semibold uppercase">
                            {request.status}
                          </span>
                        </div>

                        {request.status === 'Pending' && (
                          <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                            <input
                              type="text"
                              placeholder="ETA (e.g., 10:00 AM)"
                              value={eta[request._id] || ''}
                              onChange={(e) => setEta({ ...eta, [request._id]: e.target.value })}
                              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                            />
                            <button
                              onClick={() => handleAccept(request._id)}
                              disabled={loading[request._id]}
                              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                            >
                              {loading[request._id] ? (
                                <>
                                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                  <span>Accepting...</span>
                                </>
                              ) : (
                                <>
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  <span>Accept Request</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {request.status === 'Accepted' && (
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <button
                              onClick={() => handlePicked(request._id)}
                              disabled={loading[request._id]}
                              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                            >
                              {loading[request._id] ? (
                                <>
                                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                  <span>Updating...</span>
                                </>
                              ) : (
                                <>
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  <span>Mark as Picked</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Weekly Routes */}
          <div>
            <div className="pro-card p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-900">Weekly Routes</h2>
              </div>
              <div>
                {routes.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500 text-sm">No routes assigned</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {routes.map((route, idx) => (
                      <div key={idx} className="border-l-4 border-purple-500 pl-4 py-3 bg-purple-50 rounded-r-lg">
                        <p className="font-bold text-gray-900">{route.dayOfWeek}</p>
                        <p className="text-sm text-gray-700 font-medium">{route.time}</p>
                        <p className="text-xs text-gray-600 mt-1">Pincode: {route.pincode}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectorDashboard;
