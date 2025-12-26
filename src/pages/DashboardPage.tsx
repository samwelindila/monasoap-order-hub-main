import { useState } from "react";
import {
  ShoppingCart,
  DollarSign,
  Clock,
  CheckCircle,
  User,
  Phone,
  Mail,
  MapPin,
  Lock,
  LogOut,
  Package,
  Download,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { useAuth } from "@/hooks/useAuth";
import { useProfile, useUpdateProfile } from "@/hooks/useProfile";
import { useMyOrders, getOrdersByPeriod } from "@/hooks/useOrders";
import { downloadReport } from "@/lib/reportUtils";
import { toast } from "sonner";

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  onLoginClick: () => void;
}

export function DashboardPage({
  onNavigate,
  onLoginClick,
}: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState("orders");
  const [searchQuery, setSearchQuery] = useState("");
  const { user, signOut } = useAuth();
  const { data: profile } = useProfile();
  const { data: orders = [] } = useMyOrders(searchQuery);
  const updateProfile = useUpdateProfile();

  const [profileData, setProfileData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  useState(() => {
    if (profile)
      setProfileData({
        name: profile.name || "",
        phone: profile.phone || "",
        address: profile.address || "",
      });
  });

  if (!user) {
    return (
      <div className="py-16 animate-fade-in">
        <div className="container max-w-md text-center">
          <div className="bg-card rounded-xl p-6 md:p-8 shadow-card">
            <User className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Login Required
            </h1>
            <p className="text-muted-foreground mb-6">
              Please login to access your dashboard.
            </p>
            <Button
              onClick={onLoginClick}
              size="lg"
              className="w-full sm:w-auto"
            >
              Login to Your Account
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const totalSpent = orders
    .filter((o) => o.status === "Completed")
    .reduce((sum, o) => sum + o.total_amount, 0);
    
  const stats = [
    { icon: ShoppingCart, value: orders.length, label: "Total Orders" },
    {
      icon: DollarSign,
      value: `Tsh ${totalSpent.toLocaleString('en-US')}`,
      label: "Total Spent",
    },
    {
      icon: Clock,
      value: orders.filter((o) => o.status === "Pending").length,
      label: "Pending",
    },
    {
      icon: CheckCircle,
      value: orders.filter((o) => o.status === "Completed").length,
      label: "Completed",
    },
  ];

  const handleDownloadReport = (period: "day" | "week" | "month") => {
    const filtered = getOrdersByPeriod(orders, period);
    if (filtered.length === 0) {
      toast.error(`No orders found for this ${period}`);
      return;
    }
    downloadReport(
      filtered,
      period === "day"
        ? "Today"
        : period === "week"
        ? "This Week"
        : "This Month",
      `my_orders_${period}`
    );
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile.mutateAsync(profileData);
  };

  const handleLogout = async () => {
    await signOut();
    onNavigate("home");
  };

  const formatDateTime = (dateString: string) =>
    new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="py-8 animate-fade-in">
      <div className="container">
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            My Dashboard
          </h1>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["orders", "profile", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-medium whitespace-nowrap text-sm md:text-base 
            ${
              activeTab === tab
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
            }`}
            >
              {tab === "orders"
                ? "My Orders"
                : tab === "profile"
                ? "My Profile"
                : "Account Settings"}
            </button>
          ))}
        </div>

        {activeTab === "orders" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadReport("day")}
                >
                  <Download className="w-4 h-4" />
                  Today
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadReport("week")}
                >
                  <Download className="w-4 h-4" />
                  Week
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadReport("month")}
                >
                  <Download className="w-4 h-4" />
                  Month
                </Button>
              </div>
            </div>
            <div className="bg-card rounded-xl shadow-card overflow-hidden">
              {orders.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="ocean-gradient text-primary-foreground">
                        <th className="text-left p-3 font-semibold text-sm">
                          Order ID
                        </th>
                        <th className="text-left p-3 font-semibold text-sm">
                          Product
                        </th>
                        <th className="text-left p-3 font-semibold text-sm">
                          Qty
                        </th>
                        <th className="text-left p-3 font-semibold text-sm">
                          Amount
                        </th>
                        <th className="text-left p-3 font-semibold text-sm">
                          Status
                        </th>
                        <th className="text-left p-3 font-semibold text-sm">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          className="border-b border-border hover:bg-muted/50"
                        >
                          <td className="p-3 font-medium text-sm">
                            {order.id.slice(0, 8)}...
                          </td>
                          <td className="p-3 text-sm">{order.product_name}</td>
                          <td className="p-3 text-sm">{order.quantity}</td>
                          <td className="p-3 font-semibold text-primary text-sm">
                            Tsh {order.total_amount.toLocaleString('en-US')}
                          </td>
                          <td className="p-3">
                            <StatusBadge
                              status={
                                order.status
                                  .toLowerCase()
                                  .replace(" ", "-") as any
                              }
                            />
                          </td>
                          <td className="p-3 text-muted-foreground text-sm">
                            {formatDateTime(order.created_at)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Orders Yet</h3>
                  <Button onClick={() => onNavigate("order")}>
                    <ShoppingCart className="w-4 h-4" />
                    Place Your First Order
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="bg-card rounded-xl p-4 md:p-8 shadow-card max-w-2xl">
            <form onSubmit={handleProfileUpdate} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      className="pl-11"
                      value={profileData.name}
                      onChange={(e) =>
                        setProfileData({ ...profileData, name: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      className="pl-11"
                      value={profileData.phone}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3 w-5 h-5 text-muted-foreground" />
                  <Textarea
                    className="pl-11 min-h-[80px]"
                    value={profileData.address}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        address: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <Button type="submit" disabled={updateProfile.isPending}>
                {updateProfile.isPending ? "Updating..." : "Update Profile"}
              </Button>
            </form>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="bg-card rounded-xl p-4 md:p-8 shadow-card max-w-2xl">
            <h3 className="text-xl font-semibold mb-4">Logout</h3>
            <p className="text-muted-foreground mb-4">
              Sign out of your account
            </p>
            <Button variant="destructive" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Logout from Account
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}