import React, { useState } from 'react';
import type { User } from '../types/User';
import { users as familyUsers } from '../data/Families';
import { 
  LogOut, 
  Users, 
  BarChart3, 
  FileText, 
  Settings,
  Droplets,
  HeartHandshake,
  Building,
  PlusCircle,
  Edit,
  Eye,
  Calendar,
  TrendingUp,
  UserCircle2,
  X
} from 'lucide-react';

interface DashboardProps {
  currentUser: User;
  subordinates: User[];
  onLogout: () => void;
  onUpdateData: (userId: string, newData: Partial<User>) => boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  currentUser, 
  subordinates, 
  onLogout, 
  onUpdateData 
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedUser, setSelectedUser] = useState<User>(currentUser);
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState<User | null>(null);

  const navigationItems = [
    { id: 'overview', name: 'Overview', icon: BarChart3, roles: ['L1', 'L2', 'L3'] },
    { id: 'families', name: 'Families', icon: HeartHandshake, roles: ['L1'] },
    { id: 'coy', name: 'Coy', icon: Building, roles: ['L1'] },
    { id: 'reports', name: 'Reports', icon: FileText, roles: ['L1', 'L2', 'L3'] },
    { id: 'settings', name: 'Settings', icon: Settings, roles: ['L1', 'L2', 'L3'] },
  ];

  const visibleNavItems = navigationItems.filter(item => item.roles.includes(currentUser.userType));

  const allAccessibleUsers = [currentUser, ...subordinates];


  const canEditUser = (user: User): boolean => {
    if (user.id === currentUser.id) return true;
    return subordinates.some(sub => sub.id === user.id);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-1">Welcome back, {currentUser.name}!</h2>
          <p className="text-blue-200 font-medium text-lg mb-3">{currentUser.designation}</p>
          <div className="text-sm text-blue-100 space-y-1">
            <p><strong>Spouse:</strong> {currentUser.spouseName || 'N/A'}</p>
            <p><strong>DOB:</strong> {currentUser.dob || 'N/A'}</p>
          </div>
          <p className="text-blue-100 mt-3">
            {currentUser.department} • {currentUser.location}
          </p>
        </div>
        <div className="hidden md:block">
          <img src={currentUser.photoUrl} alt="User" className="w-32 h-32 rounded-full border-4 border-white shadow-lg" />
        </div>
      </div>

      
     

      {/* Recent Projects */}
    </div>
  );

 


  const renderFamilies = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Manage Families</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Spouse
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Children
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Department
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white  divide-y divide-gray-200 ">
            {familyUsers.map((user) =>  
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <img className="h-10 w-10 rounded-full" src={user.photoUrl} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{user.spouseName || 'N/A'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {user.childrenNames && user.childrenNames.length > 0 
                      ? user.childrenNames.join(', ')
                      : 'None'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{user.department}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{user.location}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    className="text-blue-600 hover:text-blue-900 mr-3"
                    onClick={() => {
                      setSelectedFamily(user);
                      setShowFamilyModal(true);
                    }}
                  >
                    <Eye className="w-4 h-4 inline mr-1" /> View
                  </button>
                  <button className="text-green-600 hover:text-green-900">
                    <Edit className="w-4 h-4 inline mr-1" /> Edit
                  </button>
                </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );



  const renderCoy = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Manage Coy</h2>
      <p className="text-gray-600">Coy (Company) management panel coming soon...</p>
      {/* Placeholder for Coy data and management tools */}
    </div>
  );

  // Family Details Modal
  const renderFamilyModal = () => {
    if (!selectedFamily) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl overflow-hidden">
          {/* Modal Header */}
          <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
            <h3 className="text-xl font-bold">Family Details</h3>
            <button 
              onClick={() => setShowFamilyModal(false)}
              className="text-white hover:text-gray-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* Aadhaar Card Style Content */}
          <div className="p-6">
            <div className="border-2 border-blue-500 rounded-lg overflow-hidden">
              {/* Card Header */}
              <div className="bg-blue-500 text-white p-4 flex justify-between items-center">
                <div>
                  <h4 className="text-lg font-bold">Family Information Card</h4>
                  <p className="text-sm">Indian Armed Forces</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">ID: {selectedFamily.id}</p>
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Photo Section */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500 mb-4">
                    <img 
                      src={selectedFamily.photoUrl || 'https://via.placeholder.com/150'} 
                      alt={selectedFamily.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-lg">{selectedFamily.name}</h4>
                    <p className="text-sm text-gray-600">{selectedFamily.designation}</p>
                  </div>
                </div>
                
                {/* Personal Details */}
                <div className="col-span-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Department</p>
                      <p className="font-medium">{selectedFamily.department}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{selectedFamily.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{selectedFamily.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date of Birth</p>
                      <p className="font-medium">{selectedFamily.dob || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Age</p>
                      <p className="font-medium">{selectedFamily.age || 'Not provided'}</p>
                    </div>
                  
                  </div>
                </div>
              </div>
              
              {/* Family Details Section */}
              <div className="border-t border-gray-200 p-6">
                <h4 className="font-bold text-lg mb-4">Family Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500">Spouse</p>
                    <p className="font-medium">{selectedFamily.spouseName || 'Not provided'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Children</p>
                    {selectedFamily.childrenNames && selectedFamily.childrenNames.length > 0 ? (
                      <ul className="list-disc pl-5">
                        {selectedFamily.childrenNames.map((child, index) => (
                          <li key={index} className="font-medium">{child}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="font-medium">No children</p>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Parent Information */}
              <div className="border-t border-gray-200 p-6">
                <h4 className="font-bold text-lg mb-4">Reporting Structure</h4>
                <div>
                  <p className="text-sm text-gray-500">Reports To</p>
                  <p className="font-medium">{selectedFamily.parentid || 'Top Level'}</p>
                </div>
              </div>
              
              {/* Footer */}
              <div className="bg-gray-100 p-4 text-center">
                <p className="text-sm text-gray-600">This is an official document of the Indian Armed Forces</p>
              </div>
            </div>
          </div>
          
          {/* Modal Footer */}
          <div className="bg-gray-100 px-6 py-4 flex justify-end">
            <button 
              onClick={() => setShowFamilyModal(false)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
            <div className="inline-flex items-center justify-center w-40 h-12  ">
              <img src="./src/assets/Awwa2-logo.png" alt="AWWA Deep" className="w-40 h-12" />
            </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {visibleNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.name}
                </button>
              ))}
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                {/* <p className="text-xs text-gray-500">{getUserTypeLabel(currentUser.userType)}</p> */}
              </div>
              <button
                onClick={onLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex-1">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'families' && currentUser.userType === 'L1' && renderFamilies()}
          {activeTab === 'coy' && currentUser.userType === 'L1' && renderCoy()}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Settings</h2>
              <p className="text-gray-600">Settings panel coming soon...</p>
            </div>
          )}
        </div>
      </div>
      {showFamilyModal && renderFamilyModal()}
    </div>
  );
};

export default Dashboard;