import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faRefresh, faShield, faLock, faFileCsv, faFilter } from '@fortawesome/free-solid-svg-icons';
import { supabase } from '../lib/supabase';

function Admin() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFormType, setSelectedFormType] = useState('all');

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      setUsers(data || []);
      setFilteredUsers(data || []);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users by form type
  useEffect(() => {
    if (selectedFormType === 'all') {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(users.filter(user => user.form_type === selectedFormType));
    }
  }, [selectedFormType, users]);

  // Get unique form types for filter dropdown
  const formTypes = ['all', ...new Set(users.map(u => u.form_type).filter(Boolean))];

  // Get count for each form type
  const getFormTypeCount = (formType) => {
    if (formType === 'all') return users.length;
    return users.filter(u => u.form_type === formType).length;
  };

  // Format form type name for display
  const formatFormTypeName = (formType) => {
    if (!formType) return 'N/A';
    const names = {
      'ai-prompts': 'AI Prompts',
      'essay-brainstorm': '50 Essay Brainstorm Cards',
      'scholarship-hunter': 'Scholarship Hunter',
      'cold-emails': 'Cold Emails',
      'resume-template': 'Resume Template',
      'intern-list': '50 Intern List'
    };
    return names[formType] || formType;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isPasswordEncrypted = (password) => {
    if (!password) return false;
    // Encrypted passwords are in format: salt:hash (base64)
    return password.includes(':') && password.length > 20;
  };

  // Export to CSV function
  const exportToCSV = () => {
    if (users.length === 0) {
      alert('No data to export');
      return;
    }

    // Prepare CSV headers
    const headers = [
      'Email',
      'First Name',
      'Last Name',
      'Role',
      'High School/University',
      'Form Type',
      'Student Level',
      'Essay Type',
      'Field of Study',
      'Password Status',
      'Signup Date'
    ];

    // Prepare CSV rows
    const rows = users.map(user => [
      user.email || '',
      user.first_name || '',
      user.last_name || '',
      user.role || '',
      user.school_name || '',
      user.form_type || '',
      user.student_level || '',
      user.essay_type || '',
      user.field_of_study || '',
      isPasswordEncrypted(user.password) ? 'Encrypted' : (user.password ? 'Plain Text' : 'N/A'),
      user.created_at ? formatDate(user.created_at) : 'N/A'
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => {
        // Escape commas and quotes in cell values
        const cellValue = String(cell || '');
        if (cellValue.includes(',') || cellValue.includes('"') || cellValue.includes('\n')) {
          return `"${cellValue.replace(/"/g, '""')}"`;
        }
        return cellValue;
      }).join(','))
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `lead-magnet-users-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <FontAwesomeIcon icon={faXmark} className="rotate-45" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={exportToCSV}
              disabled={loading || users.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Export to CSV (can be imported to Google Sheets)"
            >
              <FontAwesomeIcon icon={faFileCsv} />
              <span>Export to CSV</span>
            </button>
            <button
              onClick={fetchUsers}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FontAwesomeIcon icon={faRefresh} className={loading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">View all registered users and their information</p>
          
          {/* Filter Section */}
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faFilter} className="text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by Resource:</span>
            </div>
            <select
              value={selectedFormType}
              onChange={(e) => setSelectedFormType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white text-gray-900"
            >
              <option value="all">All Resources ({users.length})</option>
              {formTypes.filter(ft => ft !== 'all').map(formType => (
                <option key={formType} value={formType}>
                  {formatFormTypeName(formType)} ({getFormTypeCount(formType)})
                </option>
              ))}
            </select>
            {selectedFormType !== 'all' && (
              <button
                onClick={() => setSelectedFormType('all')}
                className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Clear Filter
              </button>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="inline-block animate-spin text-4xl text-emerald-500 mb-4">
              ⏳
            </div>
            <p className="text-gray-600">Loading users...</p>
          </div>
        )}

        {/* Users Table */}
        {!loading && !error && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                {selectedFormType === 'all' ? (
                  <>Total Users: <span className="text-emerald-500">{users.length}</span></>
                ) : (
                  <>
                    {formatFormTypeName(selectedFormType)}: <span className="text-emerald-500">{filteredUsers.length}</span> users
                  </>
                )}
              </h2>
              {selectedFormType !== 'all' && (
                <span className="text-sm text-gray-500">
                  Showing {filteredUsers.length} of {users.length} total users
                </span>
              )}
            </div>

            {filteredUsers.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <p className="text-lg">
                  {selectedFormType === 'all' 
                    ? 'No users found in the database.' 
                    : `No users found for ${formatFormTypeName(selectedFormType)}.`}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Form Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Password
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Signup Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{user.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {user.first_name} {user.last_name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{user.role || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                            {formatFormTypeName(user.form_type)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {isPasswordEncrypted(user.password) ? (
                            <div className="flex items-center gap-2 text-sm text-green-600">
                              <FontAwesomeIcon icon={faShield} />
                              <span>Encrypted</span>
                            </div>
                          ) : user.password ? (
                            <div className="flex items-center gap-2 text-sm text-orange-600">
                              <FontAwesomeIcon icon={faLock} />
                              <span>Plain Text</span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400">N/A</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(user.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Stats Summary */}
        {!loading && !error && users.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resource Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {formTypes.filter(ft => ft !== 'all').map(formType => (
                <div 
                  key={formType} 
                  className={`bg-white rounded-lg shadow-sm p-4 border-2 cursor-pointer transition-all ${
                    selectedFormType === formType 
                      ? 'border-emerald-500 bg-emerald-50' 
                      : 'border-gray-200 hover:border-emerald-300'
                  }`}
                  onClick={() => setSelectedFormType(formType)}
                >
                  <div className="text-sm text-gray-600 mb-1">{formatFormTypeName(formType)}</div>
                  <div className="text-2xl font-bold text-emerald-600">{getFormTypeCount(formType)}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {((getFormTypeCount(formType) / users.length) * 100).toFixed(1)}% of total
                  </div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-sm text-gray-600 mb-1">Total Users</div>
                <div className="text-2xl font-bold text-gray-900">{users.length}</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-sm text-gray-600 mb-1">Encrypted Passwords</div>
                <div className="text-2xl font-bold text-green-600">
                  {users.filter(u => isPasswordEncrypted(u.password)).length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-sm text-gray-600 mb-1">Unique Resources</div>
                <div className="text-2xl font-bold text-emerald-600">
                  {new Set(users.map(u => u.form_type).filter(Boolean)).size}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="text-sm text-gray-600 mb-1">Recent (Last 24h)</div>
                <div className="text-2xl font-bold text-blue-600">
                  {users.filter(u => {
                    if (!u.created_at) return false;
                    const signupDate = new Date(u.created_at);
                    const now = new Date();
                    const hoursDiff = (now - signupDate) / (1000 * 60 * 60);
                    return hoursDiff <= 24;
                  }).length}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;

