import type React from "react";
import {
  BarChart3,
  Car,
  Users,
  AlertTriangle,
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Section 1: Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Journeys"
          value="421"
          icon={Calendar}
          color="bg-[#bfd730]"
        />
        <StatCard
          title="Active Drivers"
          value="32"
          icon={Users}
          color="bg-[#8eb50b]"
        />
        <StatCard
          title="Available Vehicles"
          value="18"
          icon={Car}
          color="bg-[#bfd730]"
        />
        <StatCard
          title="Incidents"
          value="2"
          icon={AlertTriangle}
          color="bg-[#8eb50b]"
        />
      </div>

      {/* Section 2: Activities and Incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityCard />
        <IncidentsCard />
      </div>

      {/* Section 3: Current Bookings */}
      <div>
        <CurrentBookingsCard />
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`${color} p-3 rounded-full`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </div>
  );
}

function ActivityCard() {
  const activities = [
    { title: "Total", value: "421", icon: BarChart3 },
    { title: "Active", value: "32", icon: TrendingUp },
    { title: "Upcoming", value: "56", icon: Clock },
    { title: "Completed", value: "321", icon: CheckCircle2 },
    { title: "Cancelled", value: "12", icon: XCircle },
  ];

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700">Activities</h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {activities.map((activity) => (
            <div key={activity.title} className="flex items-center">
              <activity.icon className="h-5 w-5 text-[#8eb50b] mr-2" />
              <div>
                <p className="text-sm text-gray-500">{activity.title}</p>
                <p className="text-lg font-semibold">{activity.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IncidentsCard() {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700">
          Incidents & Complaints
        </h3>
      </div>
      <div className="p-6">
        <div className="flex justify-center items-center space-x-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-2">
              <span className="text-xl font-bold text-red-600">2</span>
            </div>
            <p className="text-sm text-gray-500">Incidents</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 mb-2">
              <span className="text-xl font-bold text-orange-600">3</span>
            </div>
            <p className="text-sm text-gray-500">Complaints</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CurrentBookingsCard() {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-700">
          Current Bookings (0)
        </h3>
        <button className="px-4 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09] transition-colors">
          Create New
        </button>
      </div>
      <div className="p-6">
        <div className="flex justify-center items-center py-8 text-gray-500">
          No records found
        </div>
      </div>
    </div>
  );
}
