import { useState } from "react"

function AdminDashboard({ onExit }) {
    const [activeSection, setActiveSection] = useState("Dashboard")

    const menuItems = [
        "Dashboard",
        "Orders",
        "Reservations",
        "Menu Management",
        "Customers",
        "Contact Messages",
        "Settings",
    ]

    return (
        <div className="flex min-h-screen flex-col bg-[#fffdf7] md:flex-row">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#173f35] p-4 text-white md:w-64 md:p-6">

                <h1 className="mb-10 text-2xl font-bold">
                    DineFlow<span className="text-[#d99a35]">.</span>
                </h1>

                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Admin Panel
                </p>

                <nav className="flex w-full gap-2 overflow-x-auto pb-3 md:flex-col md:overflow-x-visible md:overflow-y-visible md:pb-0">
                    {menuItems.map((item) => (
                        <button
                            key={item}
                            onClick={() => setActiveSection(item)}
                            className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm transition cursor-pointer ${activeSection === item
                                ? "bg-[#d99a35] font-semibold text-white"
                                : "text-gray-200 hover:bg-white/10"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </nav>

            </aside>

            {/* Main Content */}
            <main className="min-w-0 flex-1 p-4 md:p-6">
                <button
                    onClick={onExit}
                    className="mb-6 rounded-lg bg-[#173f35] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#245747] cursor-pointer"
                >
                    ← Back to Website
                </button>
                <h2 className="text-2xl font-bold text-[#173f35]">
                    {activeSection}
                </h2>

                <p className="mt-2 text-gray-500">
                    {activeSection === "Dashboard"
                        ? "Welcome to DineFlow Admin Panel."
                        : `Manage your ${activeSection} here.`}
                </p>
                {activeSection === "Dashboard" && (
                    <>
                        {/* Statistics Cards */}
                        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {[
                                { title: "Total Orders", value: "125", icon: "🛒" },
                                { title: "Total Revenue", value: "₹45,800", icon: "💰" },
                                { title: "Total Customers", value: "320", icon: "👥" },
                                { title: "Reservations", value: "28", icon: "🍽️" },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="font-medium text-gray-500">
                                            {item.title}
                                        </p>

                                        <span className="text-2xl">
                                            {item.icon}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-3xl font-bold text-[#173f35]">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>
                        {/* Recent Orders */}
                        <div className="mt-10 rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <div className="mb-6 flex items-center justify-between">
                                <h3 className="text-xl font-bold text-[#173f35]">
                                    Recent Orders
                                </h3>

                                <button className="cursor-pointer text-sm font-semibold text-[#d99a35] hover:text-[#173f35]">
                                    View All
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[600px] text-left">

                                    <thead>
                                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                                            <th className="pb-4">Order ID</th>
                                            <th className="pb-4">Customer</th>
                                            <th className="pb-4">Amount</th>
                                            <th className="pb-4">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-sm">

                                        {[
                                            { id: "#DF1001", name: "Rahul Sharma", amount: "₹850", status: "Delivered" },
                                            { id: "#DF1002", name: "Amit Verma", amount: "₹1,200", status: "Preparing" },
                                            { id: "#DF1003", name: "Priya Singh", amount: "₹650", status: "Pending" },
                                            { id: "#DF1004", name: "Neha Gupta", amount: "₹950", status: "Confirmed" },
                                        ].map((order) => (
                                            <tr key={order.id} className="border-b border-gray-100 last:border-0">

                                                <td className="py-4 font-semibold text-[#173f35]">
                                                    {order.id}
                                                </td>

                                                <td className="py-4 text-gray-600">
                                                    {order.name}
                                                </td>

                                                <td className="py-4 font-medium text-gray-700">
                                                    {order.amount}
                                                </td>

                                                <td className="py-4">
                                                    <span className="rounded-full bg-[#f5f2e9] px-3 py-1 text-xs font-semibold text-[#173f35]">
                                                        {order.status}
                                                    </span>
                                                </td>

                                            </tr>
                                        ))}

                                    </tbody>
                                </table>
                            </div>

                        </div>
                    </>
                )}
                {activeSection === "Orders" && (
                    <div className="mt-8 space-y-6">

                        {/* Order Statistics */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {[
                                { title: "Total Orders", value: "125", icon: "🛒" },
                                { title: "Pending Orders", value: "18", icon: "⏳" },
                                { title: "Preparing Orders", value: "12", icon: "👨‍🍳" },
                                { title: "Delivered Orders", value: "85", icon: "✅" },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#e9e5d9] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-gray-500">
                                            {item.title}
                                        </p>
                                        <span className="text-2xl">{item.icon}</span>
                                    </div>

                                    <h3 className="mt-3 text-3xl font-bold text-[#173f35]">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>

                        {/* Orders Table */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <div>
                                <h3 className="text-xl font-bold text-[#173f35]">
                                    All Orders
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    View and manage all customer orders.
                                </p>
                            </div>

                            {/* Search and Filter */}
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                                <input
                                    type="text"
                                    placeholder="Search by Order ID or Customer..."
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                />

                                <select className="cursor-pointer rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none">
                                    <option>All Status</option>
                                    <option>Pending</option>
                                    <option>Confirmed</option>
                                    <option>Preparing</option>
                                    <option>Out for Delivery</option>
                                    <option>Delivered</option>
                                    <option>Cancelled</option>
                                </select>

                            </div>

                            {/* Orders Table */}
                            <div className="mt-6 overflow-x-auto">

                                <table className="w-full min-w-[750px] text-left">

                                    <thead>
                                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                                            <th className="pb-4">Order ID</th>
                                            <th className="pb-4">Customer</th>
                                            <th className="pb-4">Date</th>
                                            <th className="pb-4">Amount</th>
                                            <th className="pb-4">Status</th>
                                            <th className="pb-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-sm">

                                        {[
                                            {
                                                id: "#DF1001",
                                                name: "Rahul Sharma",
                                                date: "30 Dec 2026",
                                                amount: "₹850",
                                                status: "Delivered",
                                            },
                                            {
                                                id: "#DF1002",
                                                name: "Amit Verma",
                                                date: "30 Dec 2026",
                                                amount: "₹1,200",
                                                status: "Preparing",
                                            },
                                            {
                                                id: "#DF1003",
                                                name: "Priya Singh",
                                                date: "31 Dec 2026",
                                                amount: "₹650",
                                                status: "Pending",
                                            },
                                            {
                                                id: "#DF1004",
                                                name: "Neha Gupta",
                                                date: "31 Dec 2026",
                                                amount: "₹950",
                                                status: "Confirmed",
                                            },
                                        ].map((order) => (

                                            <tr
                                                key={order.id}
                                                className="border-b border-gray-100 last:border-0"
                                            >

                                                <td className="py-5 font-semibold text-[#173f35]">
                                                    {order.id}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {order.name}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {order.date}
                                                </td>

                                                <td className="py-5 font-medium text-gray-700">
                                                    {order.amount}
                                                </td>

                                                <td className="py-5">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${order.status === "Delivered"
                                                                ? "bg-green-100 text-green-700"
                                                                : order.status === "Preparing"
                                                                    ? "bg-blue-100 text-blue-700"
                                                                    : order.status === "Pending"
                                                                        ? "bg-yellow-100 text-yellow-700"
                                                                        : "bg-purple-100 text-purple-700"
                                                            }`}
                                                    >
                                                        {order.status}
                                                    </span>
                                                </td>

                                                <td className="py-5">
                                                    <button className="cursor-pointer font-semibold text-[#173f35] hover:text-[#d99a35]">
                                                        View
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>
                )}
                {activeSection === "Reservations" && (
                    <div className="mt-8 space-y-6">

                        {/* Statistics */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {[
                                { title: "Total Reservations", value: "28", icon: "🍽️" },
                                { title: "Pending", value: "8", icon: "⏳" },
                                { title: "Confirmed", value: "15", icon: "✅" },
                                { title: "Cancelled", value: "5", icon: "❌" },
                            ].map((item) => (
                                <div key={item.title}
                                    className="rounded-2xl border border-[#e9e5d9] bg-white p-5 shadow-sm">

                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-gray-500">{item.title}</p>
                                        <span className="text-2xl">{item.icon}</span>
                                    </div>

                                    <h3 className="mt-3 text-3xl font-bold text-[#173f35]">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>

                        {/* Reservations Table */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                <div>
                                    <h3 className="text-xl font-bold text-[#173f35]">
                                        All Reservations
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Manage customer table bookings.
                                    </p>
                                </div>

                                <button className="rounded-lg bg-[#173f35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245747] cursor-pointer">
                                    + Add Reservation
                                </button>

                            </div>

                            {/* Search and Filter */}
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                                <input
                                    type="text"
                                    placeholder="Search by customer or Booking ID..."
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                />

                                <select className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none cursor-pointer">
                                    <option>All Status</option>
                                    <option>Pending</option>
                                    <option>Confirmed</option>
                                    <option>Cancelled</option>
                                </select>

                            </div>

                            {/* Table */}
                            <div className="mt-6 overflow-x-auto">

                                <table className="w-full min-w-[850px] text-left">

                                    <thead>
                                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                                            <th className="pb-4">Booking ID</th>
                                            <th className="pb-4">Customer</th>
                                            <th className="pb-4">Date</th>
                                            <th className="pb-4">Time</th>
                                            <th className="pb-4">Guests</th>
                                            <th className="pb-4">Status</th>
                                            <th className="pb-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-sm">

                                        {[
                                            {
                                                id: "#BK1001",
                                                name: "Rahul Sharma",
                                                date: "30 Dec 2026",
                                                time: "07:00 PM",
                                                guests: 4,
                                                status: "Confirmed",
                                            },
                                            {
                                                id: "#BK1002",
                                                name: "Amit Verma",
                                                date: "30 Dec 2026",
                                                time: "08:00 PM",
                                                guests: 2,
                                                status: "Pending",
                                            },
                                            {
                                                id: "#BK1003",
                                                name: "Priya Singh",
                                                date: "31 Dec 2026",
                                                time: "06:30 PM",
                                                guests: 5,
                                                status: "Confirmed",
                                            },
                                            {
                                                id: "#BK1004",
                                                name: "Neha Gupta",
                                                date: "01 Jan 2027",
                                                time: "09:00 PM",
                                                guests: 3,
                                                status: "Cancelled",
                                            },
                                        ].map((booking) => (

                                            <tr key={booking.id}
                                                className="border-b border-gray-100 last:border-0">

                                                <td className="py-5 font-semibold text-[#173f35]">
                                                    {booking.id}
                                                </td>

                                                <td className="py-5 font-medium text-gray-700">
                                                    {booking.name}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {booking.date}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {booking.time}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {booking.guests}
                                                </td>

                                                <td className="py-5">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${booking.status === "Confirmed"
                                                        ? "bg-green-100 text-green-700"
                                                        : booking.status === "Pending"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : "bg-red-100 text-red-700"
                                                        }`}>
                                                        {booking.status}
                                                    </span>
                                                </td>

                                                <td className="py-5">
                                                    <button className="mr-2 font-semibold text-[#173f35] cursor-pointer hover:text-[#d99a35]">
                                                        View
                                                    </button>

                                                    <button className="font-semibold text-red-500 cursor-pointer hover:text-red-700">
                                                        Cancel
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>
                )}
                {activeSection === "Menu Management" && (
                    <div className="mt-8 space-y-6">

                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {[
                                { title: "Total Menu Items", value: "48", icon: "🍽️" },
                                { title: "Available Items", value: "38", icon: "✅" },
                                { title: "Unavailable Items", value: "10", icon: "❌" },
                                { title: "Categories", value: "7", icon: "📂" },
                            ].map((item) => (
                                <div key={item.title}
                                    className="rounded-2xl border border-[#e9e5d9] bg-white p-5 shadow-sm">

                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-gray-500">{item.title}</p>
                                        <span className="text-2xl">{item.icon}</span>
                                    </div>

                                    <h3 className="mt-3 text-3xl font-bold text-[#173f35]">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>

                        {/* Menu Items */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                <div>
                                    <h3 className="text-xl font-bold text-[#173f35]">
                                        All Menu Items
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Manage your restaurant food menu.
                                    </p>
                                </div>

                                <button className="rounded-lg bg-[#173f35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245747] cursor-pointer">
                                    + Add New Item
                                </button>

                            </div>

                            {/* Search and Filter */}
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                                <input
                                    type="text"
                                    placeholder="Search menu item..."
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                />

                                <select className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none cursor-pointer">
                                    <option>All Categories</option>
                                    <option>Starters</option>
                                    <option>Main Course</option>
                                    <option>Rice & Biryani</option>
                                    <option>Desserts</option>
                                    <option>Indian Breads</option>
                                    <option>Beverages</option>
                                </select>

                            </div>

                            {/* Menu Table */}
                            <div className="mt-6 overflow-x-auto">

                                <table className="w-full min-w-[750px] text-left">

                                    <thead>
                                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                                            <th className="pb-4">Item</th>
                                            <th className="pb-4">Category</th>
                                            <th className="pb-4">Price</th>
                                            <th className="pb-4">Availability</th>
                                            <th className="pb-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-sm">

                                        {[
                                            {
                                                name: "Paneer Tikka",
                                                category: "Starters",
                                                price: "₹250",
                                                available: true,
                                            },
                                            {
                                                name: "Butter Paneer",
                                                category: "Main Course",
                                                price: "₹320",
                                                available: true,
                                            },
                                            {
                                                name: "Veg Biryani",
                                                category: "Rice & Biryani",
                                                price: "₹220",
                                                available: false,
                                            },
                                            {
                                                name: "Gulab Jamun",
                                                category: "Desserts",
                                                price: "₹100",
                                                available: true,
                                            },
                                        ].map((item) => (

                                            <tr key={item.name}
                                                className="border-b border-gray-100 last:border-0">

                                                <td className="py-5 font-semibold text-[#173f35]">
                                                    {item.name}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {item.category}
                                                </td>

                                                <td className="py-5 font-medium text-gray-700">
                                                    {item.price}
                                                </td>

                                                <td className="py-5">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.available
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                        }`}>
                                                        {item.available ? "Available" : "Unavailable"}
                                                    </span>
                                                </td>

                                                <td className="py-5">
                                                    <button className="mr-3 font-semibold text-[#173f35] cursor-pointer hover:text-[#d99a35]">
                                                        Edit
                                                    </button>

                                                    <button className="font-semibold text-red-500 cursor-pointer hover:text-red-700">
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>
                )}
                {activeSection === "Customers" && (
                    <div className="mt-8 space-y-6">

                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {[
                                { title: "Total Customers", value: "320", icon: "👥" },
                                { title: "Active Customers", value: "245", icon: "✅" },
                                { title: "New Customers", value: "35", icon: "🆕" },
                                { title: "Inactive Customers", value: "75", icon: "⏸️" },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#e9e5d9] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-gray-500">
                                            {item.title}
                                        </p>
                                        <span className="text-2xl">
                                            {item.icon}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 text-3xl font-bold text-[#173f35]">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>

                        {/* Customers Table */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                <div>
                                    <h3 className="text-xl font-bold text-[#173f35]">
                                        All Customers
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        View and manage your restaurant customers.
                                    </p>
                                </div>

                                <button className="cursor-pointer rounded-lg bg-[#173f35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245747]">
                                    Export Customers
                                </button>

                            </div>

                            {/* Search and Filter */}
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                                <input
                                    type="text"
                                    placeholder="Search by name, email or phone..."
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                />

                                <select className="cursor-pointer rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none">
                                    <option>All Customers</option>
                                    <option>Active</option>
                                    <option>Inactive</option>
                                </select>

                            </div>

                            {/* Customers Table */}
                            <div className="mt-6 overflow-x-auto">

                                <table className="w-full min-w-[850px] text-left">

                                    <thead>
                                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                                            <th className="pb-4">Customer</th>
                                            <th className="pb-4">Email</th>
                                            <th className="pb-4">Phone</th>
                                            <th className="pb-4">Total Orders</th>
                                            <th className="pb-4">Status</th>
                                            <th className="pb-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-sm">

                                        {[
                                            {
                                                id: 1,
                                                name: "Rahul Sharma",
                                                email: "rahul@gmail.com",
                                                phone: "9876543210",
                                                orders: 12,
                                                status: "Active",
                                            },
                                            {
                                                id: 2,
                                                name: "Amit Verma",
                                                email: "amit@gmail.com",
                                                phone: "9876543211",
                                                orders: 8,
                                                status: "Active",
                                            },
                                            {
                                                id: 3,
                                                name: "Priya Singh",
                                                email: "priya@gmail.com",
                                                phone: "9876543212",
                                                orders: 15,
                                                status: "Active",
                                            },
                                            {
                                                id: 4,
                                                name: "Neha Gupta",
                                                email: "neha@gmail.com",
                                                phone: "9876543213",
                                                orders: 3,
                                                status: "Inactive",
                                            },
                                        ].map((customer) => (

                                            <tr
                                                key={customer.id}
                                                className="border-b border-gray-100 last:border-0"
                                            >

                                                <td className="py-5 font-semibold text-[#173f35]">
                                                    {customer.name}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {customer.email}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {customer.phone}
                                                </td>

                                                <td className="py-5 font-medium text-gray-700">
                                                    {customer.orders}
                                                </td>

                                                <td className="py-5">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${customer.status === "Active"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                            }`}
                                                    >
                                                        {customer.status}
                                                    </span>
                                                </td>

                                                <td className="py-5">
                                                    <button className="mr-3 cursor-pointer font-semibold text-[#173f35] hover:text-[#d99a35]">
                                                        View
                                                    </button>

                                                    <button className="cursor-pointer font-semibold text-red-500 hover:text-red-700">
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>
                )}
                {activeSection === "Contact Messages" && (
                    <div className="mt-8 space-y-6">

                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {[
                                { title: "Total Messages", value: "86", icon: "📩" },
                                { title: "Unread Messages", value: "18", icon: "📬" },
                                { title: "Replied Messages", value: "58", icon: "✅" },
                                { title: "Pending Replies", value: "10", icon: "⏳" },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#e9e5d9] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-gray-500">
                                            {item.title}
                                        </p>
                                        <span className="text-2xl">{item.icon}</span>
                                    </div>

                                    <h3 className="mt-3 text-3xl font-bold text-[#173f35]">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>

                        {/* Messages Table */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <div>
                                <h3 className="text-xl font-bold text-[#173f35]">
                                    All Contact Messages
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    View and manage customer inquiries and messages.
                                </p>
                            </div>

                            {/* Search and Filter */}
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                                <input
                                    type="text"
                                    placeholder="Search by name, email or subject..."
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                />

                                <select className="cursor-pointer rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none">
                                    <option>All Messages</option>
                                    <option>New</option>
                                    <option>Read</option>
                                    <option>Replied</option>
                                </select>

                            </div>

                            {/* Messages Table */}
                            <div className="mt-6 overflow-x-auto">

                                <table className="w-full min-w-[850px] text-left">

                                    <thead>
                                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                                            <th className="pb-4">Customer</th>
                                            <th className="pb-4">Email</th>
                                            <th className="pb-4">Subject</th>
                                            <th className="pb-4">Date</th>
                                            <th className="pb-4">Status</th>
                                            <th className="pb-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-sm">

                                        {[
                                            {
                                                id: 1,
                                                name: "Rahul Sharma",
                                                email: "rahul@gmail.com",
                                                subject: "Order Related Query",
                                                date: "30 Dec 2026",
                                                status: "New",
                                            },
                                            {
                                                id: 2,
                                                name: "Amit Verma",
                                                email: "amit@gmail.com",
                                                subject: "Reservation Information",
                                                date: "29 Dec 2026",
                                                status: "Read",
                                            },
                                            {
                                                id: 3,
                                                name: "Priya Singh",
                                                email: "priya@gmail.com",
                                                subject: "Payment Issue",
                                                date: "28 Dec 2026",
                                                status: "Replied",
                                            },
                                            {
                                                id: 4,
                                                name: "Neha Gupta",
                                                email: "neha@gmail.com",
                                                subject: "Menu Feedback",
                                                date: "27 Dec 2026",
                                                status: "New",
                                            },
                                        ].map((message) => (

                                            <tr
                                                key={message.id}
                                                className="border-b border-gray-100 last:border-0"
                                            >

                                                <td className="py-5 font-semibold text-[#173f35]">
                                                    {message.name}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {message.email}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {message.subject}
                                                </td>

                                                <td className="py-5 text-gray-600">
                                                    {message.date}
                                                </td>

                                                <td className="py-5">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${message.status === "New"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : message.status === "Read"
                                                                ? "bg-blue-100 text-blue-700"
                                                                : "bg-green-100 text-green-700"
                                                            }`}
                                                    >
                                                        {message.status}
                                                    </span>
                                                </td>

                                                <td className="py-5">
                                                    <button className="mr-3 cursor-pointer font-semibold text-[#173f35] hover:text-[#d99a35]">
                                                        View
                                                    </button>

                                                    <button className="cursor-pointer font-semibold text-red-500 hover:text-red-700">
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>
                )}
                {activeSection === "Settings" && (
                    <div className="mt-8 space-y-6">

                        {/* Restaurant Information */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-[#173f35]">
                                Restaurant Information
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Manage your restaurant details.
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Restaurant Name
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="DineFlow Restaurant"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Contact Number
                                    </label>
                                    <input
                                        type="tel"
                                        defaultValue="9876543210"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        defaultValue="info@dineflow.com"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Restaurant Address
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="Mathura, Uttar Pradesh"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                    />
                                </div>

                            </div>

                        </div>

                        {/* Operating Hours */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-[#173f35]">
                                Operating Hours
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Set your restaurant opening and closing times.
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Opening Time
                                    </label>
                                    <input
                                        type="time"
                                        defaultValue="10:00"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Closing Time
                                    </label>
                                    <input
                                        type="time"
                                        defaultValue="22:00"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#173f35]"
                                    />
                                </div>

                            </div>

                        </div>

                        {/* Notification Settings */}
                        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-[#173f35]">
                                Notification Settings
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Manage the notifications you want to receive.
                            </p>

                            <div className="mt-6 space-y-5">

                                {[
                                    {
                                        title: "New Order Notifications",
                                        description: "Get notified when a new order is placed.",
                                    },
                                    {
                                        title: "Reservation Notifications",
                                        description: "Get notified about new table reservations.",
                                    },
                                    {
                                        title: "Contact Message Notifications",
                                        description: "Get notified when customers send messages.",
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.title}
                                        className="flex flex-col justify-between gap-3 border-b border-gray-100 pb-5 sm:flex-row sm:items-center"
                                    >

                                        <div>
                                            <h4 className="font-semibold text-[#173f35]">
                                                {item.title}
                                            </h4>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {item.description}
                                            </p>
                                        </div>

                                        <input
                                            type="checkbox"
                                            defaultChecked
                                            className="h-5 w-5 cursor-pointer accent-[#173f35]"
                                        />

                                    </div>
                                ))}

                            </div>

                        </div>

                        {/* Save Button */}
                        <div className="flex justify-end">
                            <button
                                className="w-full cursor-pointer rounded-lg bg-[#173f35] px-6 py-3 font-semibold text-white transition hover:bg-[#245747] sm:w-auto"
                            >
                                Save Settings
                            </button>
                        </div>

                    </div>
                )}
            </main>

        </div>
    )
}

export default AdminDashboard