import type React from "react";
import {
  BarChart,
  FileText,
  Download,
  Calendar,
  Filter,
  Clock,
  Car,
  Users,
  Star,
  MapPin,
  CheckCircle,
  Clipboard,
  PieChart,
  TrendingUp,
} from "lucide-react";

type ReportCardProps = {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
};

function ReportCard({
  title,
  description,
  icon: Icon,
  color,
  bgColor,
}: ReportCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="p-5">
        <div className="flex items-center mb-3">
          <div className={`${bgColor} p-3 rounded-full`}>
            <Icon className={`h-5 w-5 ${color}`} />
          </div>
          <h3 className="ml-3 text-lg font-medium">{title}</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">
            Last updated: 2 days ago
          </span>
          <button className="flex items-center gap-1 text-[#8eb50b] hover:text-[#7a9c09] text-sm font-medium">
            <FileText className="h-4 w-4" />
            Generate
          </button>
        </div>
      </div>
      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex justify-between items-center">
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
          <PieChart className="h-3.5 w-3.5" />
          Preview
        </button>
        <button className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center gap-1">
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  // Define all reports with their details
  const reports: ReportCardProps[] = [
    {
      title: "Driver Login Logout Report",
      description:
        "Track login/logout activity of each driver with timestamps and location data.",
      icon: Clock,
      color: "text-blue-700",
      bgColor: "bg-blue-100",
    },
    {
      title: "Driver Performance Report",
      description:
        "Analyze driver performance based on passenger ratings, journey details, and efficiency metrics.",
      icon: Star,
      color: "text-yellow-700",
      bgColor: "bg-yellow-100",
    },
    {
      title: "Vehicle Mileage Report",
      description:
        "Monitor distance traveled for each journey with detailed trip information and driver data.",
      icon: Car,
      color: "text-green-700",
      bgColor: "bg-green-100",
    },
    {
      title: "Passenger Feedback Report",
      description:
        "Collect and analyze passenger feedback through ratings and comments for service improvement.",
      icon: Star,
      color: "text-purple-700",
      bgColor: "bg-purple-100",
    },
    {
      title: "Passenger Bookings Report",
      description:
        "Track total bookings by passengers including completed, canceled, and expired trips.",
      icon: Clipboard,
      color: "text-indigo-700",
      bgColor: "bg-indigo-100",
    },
    {
      title: "Driver Check-In Report",
      description:
        "Monitor driver check-ins with timestamps and parking location information.",
      icon: MapPin,
      color: "text-red-700",
      bgColor: "bg-red-100",
    },
    {
      title: "Driver On Duty Report",
      description:
        "Track duty status changes for each driver with detailed timestamp information.",
      icon: CheckCircle,
      color: "text-teal-700",
      bgColor: "bg-teal-100",
    },
    {
      title: "Journey Summary Report",
      description:
        "View cumulative totals and date-wise breakdowns of all bookings and journeys.",
      icon: BarChart,
      color: "text-blue-700",
      bgColor: "bg-blue-100",
    },
    {
      title: "Passenger Booking Count",
      description:
        "Analyze date-wise passenger counts categorized by inbound, outbound, and other journey types.",
      icon: Users,
      color: "text-orange-700",
      bgColor: "bg-orange-100",
    },
    {
      title: "Revenue Analysis Report",
      description:
        "Track financial performance with detailed breakdowns of revenue by service type and time period.",
      icon: TrendingUp,
      color: "text-emerald-700",
      bgColor: "bg-emerald-100",
    },
    {
      title: "Vehicle Maintenance Report",
      description:
        "Monitor vehicle maintenance schedules, service history, and upcoming maintenance needs.",
      icon: Car,
      color: "text-gray-700",
      bgColor: "bg-gray-100",
    },
    {
      title: "Peak Hours Analysis",
      description:
        "Identify peak booking times and optimize resource allocation for maximum efficiency.",
      icon: BarChart,
      color: "text-pink-700",
      bgColor: "bg-pink-100",
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-3">
          Reports Dashboard
        </h2>
        <p className="text-gray-600 mb-4">
          Access and generate detailed reports on all system activities. Reports
          can be filtered by date and exported in Excel format.
        </p>
      </div>

      {/* Search and Export Controls */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row gap-3 items-center">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search reports..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">
              <FileText className="h-4 w-4" />
            </span>
          </div>
          <div className="relative w-full md:w-48">
            <input
              type="date"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">
              <Calendar className="h-4 w-4" />
            </span>
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09] transition-colors">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export All</span>
          </button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <ReportCard
            key={index}
            title={report.title}
            description={report.description}
            icon={report.icon}
            color={report.color}
            bgColor={report.bgColor}
          />
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Reports</p>
              <p className="text-2xl font-bold text-blue-800">12</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">
                Generated Today
              </p>
              <p className="text-2xl font-bold text-green-800">7</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <BarChart className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Exported</p>
              <p className="text-2xl font-bold text-purple-800">23</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Download className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4 border border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium">Scheduled</p>
              <p className="text-2xl font-bold text-orange-800">5</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <Calendar className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
