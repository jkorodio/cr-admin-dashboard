import {
  Search,
  Plus,
  Edit,
  FileText,
  FileQuestion,
  FileCheck,
  Shield,
  Trash2,
} from "lucide-react";

export default function ContentManagementPage() {
  // Mock content data based on the provided requirements
  const contentItems = [
    {
      id: 1,
      title: "About the Company",
      type: "Organization Info",
      description:
        "Company details like name, address, website, contact number, email, fax, mobile app store link, and company description.",
      icon: FileText,
      updated: "2 days ago",
    },
    {
      id: 2,
      title: "FAQs",
      type: "Questions",
      description:
        "Common questions about your organization and their answers.",
      icon: FileQuestion,
      updated: "1 week ago",
    },
    {
      id: 3,
      title: "Terms and Conditions",
      type: "Legal",
      description:
        "The mutual agreement between organizations and users accessing the service.",
      icon: FileCheck,
      updated: "1 month ago",
    },
    {
      id: 4,
      title: "Privacy Policy",
      type: "Legal",
      description:
        "Organization's views and processes on the information collected from users.",
      icon: Shield,
      updated: "1 month ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-3">
          Content Management
        </h2>
        <p className="text-gray-600">
          This section allows the admin to add, edit, delete, and manage the
          organization information which will be indicated in the mobile app of
          the users. You can edit your organization&apos;s details, terms, and
          privacy policy from this section.
        </p>
      </div>

      {/* Search and Add Content */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search content..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        </div>
        <button className="flex items-center gap-1 px-3 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09] transition-colors">
          <Plus className="h-4 w-4" />
          Add Content
        </button>
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contentItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-5">
              <div className="flex items-center mb-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <item.icon className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="ml-3 text-lg font-medium">{item.title}</h3>
              </div>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <div className="text-sm text-gray-500">
                Last updated: {item.updated}
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3 flex justify-end">
              <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center mr-4">
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </button>
              <button className="text-red-600 hover:text-red-800 font-medium text-sm flex items-center">
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Content Management Instructions */}
      {/* <div className="mt-8 bg-gray-50 rounded-lg border border-gray-200 p-5">
        <h3 className="text-lg font-medium mb-3">Managing Content</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-800 mb-2">
              1. About the company
            </h4>
            <p className="text-gray-600 ml-5">
              This section allows you to add company details like name, address,
              website, contact number, email, fax, mobile app store link, and
              company description.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">2. FAQs</h4>
            <p className="text-gray-600 ml-5">
              This section allows you to address common questions of your
              organization.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">
              3. Terms and Conditions
            </h4>
            <p className="text-gray-600 ml-5">
              This section represents the mutual agreement between organizations
              and users accessing the service.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">
              4. Privacy Policy
            </h4>
            <p className="text-gray-600 ml-5">
              This section shows the organization&apos;s views and processes on
              the information collected from users.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 text-sm text-gray-500 border-t border-gray-200 pt-4">
        <p>
          Disclaimer: This document is strictly private, confidential, and
          personal to its recipients and should not be copied, distributed, or
          reproduced in whole or in part, nor passed to any third party.
        </p>
      </div> */}
    </div>
  );
}
