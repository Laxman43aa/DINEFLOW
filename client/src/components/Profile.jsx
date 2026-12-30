import { useState } from "react";

function Profile({ onHomeClick, onLogout }) {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
  });

  const [editData, setEditData] = useState(user);

  const handleSave = (e) => {
    e.preventDefault();
    setUser(editData);
    setIsEditing(false);
  };

  const orders = [
    {
      id: "DF1001",
      date: "25 Dec 2026",
      items: "Paneer Tikka, Butter Naan",
      amount: 450,
      status: "Delivered",
    },
    {
      id: "DF1002",
      date: "20 Dec 2026",
      items: "Veg Biryani, Gulab Jamun",
      amount: 320,
      status: "Delivered",
    },
  ];

  const reservations = [
    {
      id: "BK1001",
      date: "30 Dec 2026",
      time: "07:30 PM",
      guests: 4,
      status: "Confirmed",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fffdf7] px-4 py-10">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#173f35]">
              My Account
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your profile, orders and reservations.
            </p>
          </div>

          <button
            onClick={onHomeClick}
            className="px-5 py-2.5 rounded-lg border border-[#173f35] text-[#173f35] font-semibold hover:bg-[#173f35] hover:text-white transition cursor-pointer"
          >
            Back to Home
          </button>

        </div>

        {/* Profile Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Sidebar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 h-fit">

            <div className="text-center pb-6 border-b border-gray-100">

              <div className="w-20 h-20 mx-auto rounded-full bg-[#173f35] text-white flex items-center justify-center text-3xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <h2 className="font-bold text-lg text-[#173f35] mt-3">
                {user.name}
              </h2>

              <p className="text-sm text-gray-500 break-all">
                {user.email}
              </p>

            </div>

            <div className="space-y-2 mt-5">

              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition cursor-pointer ${
                  activeTab === "profile"
                    ? "bg-[#173f35] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                My Profile
              </button>

              <button
                onClick={() => setActiveTab("orders")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition cursor-pointer ${
                  activeTab === "orders"
                    ? "bg-[#173f35] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                My Orders
              </button>

              <button
                onClick={() => setActiveTab("reservations")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition cursor-pointer ${
                  activeTab === "reservations"
                    ? "bg-[#173f35] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                My Reservations
              </button>

              <button
                onClick={onLogout}
                className="w-full text-left px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
              >
                Logout
              </button>

            </div>

          </div>

          {/* Main Content */}
          <div className="md:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div>

                <div className="flex items-center justify-between gap-3 mb-7">

                  <h2 className="text-2xl font-bold text-[#173f35]">
                    Personal Information
                  </h2>

                  {!isEditing && (
                    <button
                      onClick={() => {
                        setEditData(user);
                        setIsEditing(true);
                      }}
                      className="px-4 py-2 bg-[#d99a35] text-white rounded-lg font-semibold hover:bg-[#c48725] transition cursor-pointer"
                    >
                      Edit Profile
                    </button>
                  )}

                </div>

                <form onSubmit={handleSave}>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                      </label>

                      <input
                        type="text"
                        value={isEditing ? editData.name : user.name}
                        disabled={!isEditing}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            name: e.target.value,
                          })
                        }
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#173f35] disabled:bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>

                      <input
                        type="email"
                        value={isEditing ? editData.email : user.email}
                        disabled={!isEditing}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            email: e.target.value,
                          })
                        }
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#173f35] disabled:bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        value={isEditing ? editData.phone : user.phone}
                        disabled={!isEditing}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            phone: e.target.value,
                          })
                        }
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#173f35] disabled:bg-gray-50"
                      />
                    </div>

                  </div>

                  {isEditing && (
                    <div className="flex gap-3 mt-7">

                      <button
                        type="submit"
                        className="px-6 py-3 bg-[#173f35] text-white rounded-lg font-semibold hover:bg-[#245647] transition cursor-pointer"
                      >
                        Save Changes
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-3 border border-gray-300 text-gray-600 rounded-lg font-semibold hover:bg-gray-50 transition cursor-pointer"
                      >
                        Cancel
                      </button>

                    </div>
                  )}

                </form>

              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div>

                <h2 className="text-2xl font-bold text-[#173f35] mb-7">
                  My Orders
                </h2>

                <div className="space-y-4">

                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-gray-100 rounded-xl p-5"
                    >

                      <div className="flex flex-wrap justify-between gap-3">

                        <div>
                          <h3 className="font-bold text-[#173f35]">
                            Order #{order.id}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            {order.date}
                          </p>
                        </div>

                        <span className="h-fit px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                          {order.status}
                        </span>

                      </div>

                      <p className="text-gray-600 text-sm mt-4">
                        {order.items}
                      </p>

                      <p className="font-bold text-[#173f35] mt-3">
                        Total: ₹{order.amount}
                      </p>

                    </div>
                  ))}

                </div>

              </div>
            )}

            {/* Reservations Tab */}
            {activeTab === "reservations" && (
              <div>

                <h2 className="text-2xl font-bold text-[#173f35] mb-7">
                  My Reservations
                </h2>

                <div className="space-y-4">

                  {reservations.map((reservation) => (
                    <div
                      key={reservation.id}
                      className="border border-gray-100 rounded-xl p-5"
                    >

                      <div className="flex flex-wrap justify-between gap-3">

                        <div>
                          <h3 className="font-bold text-[#173f35]">
                            Booking #{reservation.id}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            {reservation.date}
                          </p>
                        </div>

                        <span className="h-fit px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                          {reservation.status}
                        </span>

                      </div>

                      <div className="flex flex-wrap gap-6 text-sm text-gray-600 mt-4">
                        <p>Time: {reservation.time}</p>
                        <p>Guests: {reservation.guests}</p>
                      </div>

                    </div>
                  ))}

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;