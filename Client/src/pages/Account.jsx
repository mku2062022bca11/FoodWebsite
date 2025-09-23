import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import { formContext, alertContext } from "../App";

const Account = () => {
  const { form, setForm } = useContext(formContext);
  const { handleAlert } = useContext(alertContext);
  const navigate = useNavigate();
  const orders = useSelector((state) => state.orderInfo.orders);

  // Profile editing state
  const [username, setUsername] = useState(form.username);
  const [email, setEmail] = useState(form.email);
  const [isEditing, setIsEditing] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  // Address management state
  const [addresses, setAddresses] = useState([
    { id: 1, type: "Home", address: "123 Main St, City, State 12345" },
    { id: 2, type: "Work", address: "456 Office Blvd, City, State 67890" }
  ]);
  const [newAddress, setNewAddress] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    promotionalEmails: true,
    darkMode: false
  });

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSaveProfile = () => {
    if (!username.trim()) {
      alert("Username cannot be empty");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address");
      return;
    }

    setForm({
      ...form,
      username: username.trim(),
      email: email.trim()
    });

    setIsEditing(false);
    handleAlert(); // Show success alert
  };

  const handlePasswordChange = () => {
    if (!currentPassword) {
      alert("Please enter your current password");
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      alert("New password must be at least 6 characters long");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    // In a real app, this would make an API call
    alert("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordChange(false);
    handleAlert();
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      // Clear form data
      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      navigate("/");
    }
  };

  const handleAddAddress = () => {
    if (!newAddress.trim()) {
      alert("Please enter an address");
      return;
    }

    const newAddr = {
      id: addresses.length + 1,
      type: "Other",
      address: newAddress.trim()
    };

    setAddresses([...addresses, newAddr]);
    setNewAddress("");
    setShowAddressForm(false);
    handleAlert();
  };

  const handleDeleteAddress = (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      setAddresses(addresses.filter(addr => addr.id !== id));
      handleAlert();
    }
  };

  const handleSettingChange = (setting) => {
    setSettings({
      ...settings,
      [setting]: !settings[setting]
    });
  };

  return (
    <div className="bg-blue-100 md:h-screen h-svh">
      <Navbar />
      <div className=" flex flex-col items-center mt-32">
        <div className="relative w-20 h-20 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
          <svg
            className="absolute w-[90px] h-24 text-gray-400 -left-1"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            ></path>
          </svg>
        </div>

        <div className="w-full max-w-4xl px-4 space-y-8">
          {/* Profile Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Profile Information</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Username</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter username"
                  />
                ) : (
                  <h1 className="text-xl md:text-2xl font-semibold">{form.username}</h1>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter email"
                  />
                ) : (
                  <h1 className="md:text-lg">{form.email}</h1>
                )}
              </div>

              <div className="space-y-2">
                {isEditing ? (
                  <div className="space-x-2">
                    <button
                      onClick={handleSaveProfile}
                      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setUsername(form.username);
                        setEmail(form.email);
                        setIsEditing(false);
                      }}
                      className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Password Change Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Change Password</h2>
            <button
              onClick={() => setShowPasswordChange(!showPasswordChange)}
              className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
            >
              {showPasswordChange ? 'Hide Password Change' : 'Change Password'}
            </button>

            {showPasswordChange && (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter current password"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter new password"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Confirm new password"
                  />
                </div>
                <button
                  onClick={handlePasswordChange}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  Update Password
                </button>
              </div>
            )}
          </div>

          {/* Order History Summary */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Order History</h2>
            <div className="space-y-2">
              <p className="text-lg">Total Orders: <span className="font-semibold">{orders.length}</span></p>
              {orders.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-semibold mb-2">Recent Orders:</h3>
                  <div className="space-y-2">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order.id} className="border p-3 rounded">
                        <p>Order #{order.id} - {order.date}</p>
                        <p>Total: ₹{order.total}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <button
                onClick={() => navigate('/orders')}
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
              >
                View All Orders
              </button>
            </div>
          </div>

          {/* Address Management */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Addresses</h2>
            <div className="space-y-4">
              {addresses.map((addr) => (
                <div key={addr.id} className="border p-3 rounded flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{addr.type}</p>
                    <p>{addr.address}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              ))}

              <button
                onClick={() => setShowAddressForm(!showAddressForm)}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                {showAddressForm ? 'Cancel' : 'Add New Address'}
              </button>

              {showAddressForm && (
                <div className="mt-4 space-y-2">
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter new address"
                  />
                  <button
                    onClick={handleAddAddress}
                    className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                  >
                    Add Address
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Account Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Email Notifications</span>
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={() => handleSettingChange('emailNotifications')}
                  className="w-4 h-4"
                />
              </div>
              <div className="flex items-center justify-between">
                <span>SMS Notifications</span>
                <input
                  type="checkbox"
                  checked={settings.smsNotifications}
                  onChange={() => handleSettingChange('smsNotifications')}
                  className="w-4 h-4"
                />
              </div>
              <div className="flex items-center justify-between">
                <span>Promotional Emails</span>
                <input
                  type="checkbox"
                  checked={settings.promotionalEmails}
                  onChange={() => handleSettingChange('promotionalEmails')}
                  className="w-4 h-4"
                />
              </div>
              <div className="flex items-center justify-between">
                <span>Dark Mode</span>
                <input
                  type="checkbox"
                  checked={settings.darkMode}
                  onChange={() => handleSettingChange('darkMode')}
                  className="w-4 h-4"
                />
              </div>
            </div>
          </div>

          {/* Logout Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-red-600">Account Actions</h2>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
