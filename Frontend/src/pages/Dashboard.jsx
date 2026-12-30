
import {
    LayoutDashboard,
    Package,
    Tags,
    ShoppingCart,
    ClipboardList,
    Users,
    Truck,
    BarChart3,
    LogOut,
    Search,
    Bell,
    Menu,
    DollarSign,
    TrendingUp,
    UserRound,
    Boxes
} from "lucide-react";

const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Categories", icon: Tags },
    { name: "Sales", icon: ShoppingCart },
    { name: "Purchases", icon: ClipboardList },
    { name: "Customers", icon: Users },
    { name: "Suppliers", icon: Truck },
    { name: "Users", icon: UserRound },
    { name: "Reports", icon: BarChart3 }
];

const summaryCards = [
    {
        title: "Total Revenue",
        value: "$12,450.00",
        change: "+12.5%",
        icon: DollarSign
    },
    {
        title: "Total Sales",
        value: "1,245",
        change: "+8.2%",
        icon: ShoppingCart
    },
    {
        title: "Total Products",
        value: "320",
        change: "+4.5%",
        icon: Boxes
    },
    {
        title: "Total Customers",
        value: "856",
        change: "+10.1%",
        icon: Users
    }
];

function Dashboard() {
    return (
        <div className="min-h-screen bg-slate-100 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col">
                <div className="px-6 py-6 border-b border-slate-700">
                    <h1 className="text-2xl font-bold text-blue-400">
                        POS-SYS
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        Point of Sale Management
                    </p>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {menuItems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.name}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                                    index === 0
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800"
                                }`}
                            >
                                <Icon size={19} />
                                {item.name}
                            </button>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-700">
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-lg">
                        <LogOut size={19} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">

                {/* Header */}
                <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button className="md:hidden text-slate-600">
                            <Menu size={23} />
                        </button>

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                Dashboard
                            </h2>
                            <p className="text-sm text-slate-500">
                                Welcome back to POS-SYS
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center bg-slate-100 px-3 py-2 rounded-lg">
                            <Search size={18} className="text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent outline-none px-2 text-sm w-36"
                            />
                        </div>

                        <button className="relative text-slate-600">
                            <Bell size={21} />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                        </button>

                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                A
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-sm font-semibold text-slate-800">
                                    Admin
                                </p>
                                <p className="text-xs text-slate-500">
                                    Administrator
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <section className="p-4 md:p-8">

                    {/* Page Title */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">
                            Overview
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            Here's what's happening with your store today.
                        </p>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                        {summaryCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.title}
                                    className="bg-white p-5 rounded-xl shadow-sm border border-slate-200"
                                >
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm text-slate-500">
                                            {card.title}
                                        </p>

                                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                                            <Icon size={21} />
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-800 mt-4">
                                        {card.value}
                                    </h3>

                                    <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                                        <TrendingUp size={15} />
                                        {card.change} from last month
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Bottom Section */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-8">

                        {/* Sales Overview */}
                        <div className="xl:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800">
                                Sales Overview
                            </h3>

                            <p className="text-sm text-slate-500 mt-1">
                                Monthly sales performance
                            </p>

                            <div className="h-64 flex items-end justify-around gap-3 pt-8">
                                {[45, 65, 50, 80, 60, 90, 70, 55, 85, 65, 95, 75].map(
                                    (height, index) => (
                                        <div
                                            key={index}
                                            className="flex-1 flex flex-col items-center gap-2"
                                        >
                                            <div
                                                className="w-full max-w-12 bg-blue-500 rounded-t-md hover:bg-blue-600 transition"
                                                style={{ height: `${height}%` }}
                                            />
                                            <span className="text-xs text-slate-400">
                                                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][index]}
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800">
                                Recent Activity
                            </h3>

                            <p className="text-sm text-slate-500 mt-1">
                                Latest store activities
                            </p>

                            <div className="mt-6 space-y-5">
                                {[
                                    ["New Sale", "Invoice #INV-001", "$120.00"],
                                    ["New Purchase", "Invoice #PUR-001", "$250.00"],
                                    ["New Customer", "John Smith", "Registered"],
                                    ["New Product", "Coca-Cola 330ml", "Added"]
                                ].map((activity, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-center gap-3"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">
                                                {activity[0]}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {activity[1]}
                                            </p>
                                        </div>

                                        <span className="text-sm font-semibold text-slate-700">
                                            {activity[2]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </section>
            </main>
        </div>
    );
}

export default Dashboard;
