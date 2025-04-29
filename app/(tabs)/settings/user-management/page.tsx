"use client";

import type React from "react";

import { useState } from "react";
import {
  Search,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  UserCog,
  ShieldCheck,
  AlertCircle,
  ToggleLeft,
  FileEdit,
  Unlock,
  ClipboardList,
  UserX,
} from "lucide-react";

type User = {
  id: number;
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: string;
  status: "Active" | "Inactive";
};

type Role = {
  id: number;
  name: string;
  code: string;
};

// Modal Component
function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-medium">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// Tooltip Component
function Tooltip({
  children,
  content,
}: {
  children: React.ReactNode;
  content: string;
}) {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
        {content}
      </div>
    </div>
  );
}

// Action Button Component
function ActionButton({
  onClick,
  icon: Icon,
  color,
  tooltip,
}: {
  onClick?: () => void;
  icon: React.ElementType;
  color: string;
  tooltip: string;
}) {
  return (
    <Tooltip content={tooltip}>
      <button
        onClick={onClick}
        className={`p-1.5 rounded-full hover:bg-gray-100 transition-colors ${color}`}
      >
        <Icon className="h-4 w-4" />
      </button>
    </Tooltip>
  );
}

// Pagination Component
function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className={`relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium ${
            currentPage === 1
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className={`relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium ${
            currentPage === totalPages
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          Next
        </button>
      </div>
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Showing{" "}
            <span className="font-medium">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium">
              {Math.min(currentPage * itemsPerPage, totalItems)}
            </span>{" "}
            of <span className="font-medium">{totalItems}</span> results
          </p>
        </div>
        <div>
          <nav
            className="isolate inline-flex -space-x-px rounded-md shadow-sm"
            aria-label="Pagination"
          >
            <button
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center rounded-l-md px-2 py-2 ${
                currentPage === 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span className="sr-only">First</span>
              <ChevronsLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center px-2 py-2 ${
                currentPage === 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span className="sr-only">Previous</span>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              // Show pages around current page
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                    currentPage === pageNum
                      ? "z-10 bg-[#8eb50b] text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8eb50b]"
                      : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() =>
                onPageChange(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className={`relative inline-flex items-center px-2 py-2 ${
                currentPage === totalPages
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span className="sr-only">Next</span>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
              className={`relative inline-flex items-center rounded-r-md px-2 py-2 ${
                currentPage === totalPages
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span className="sr-only">Last</span>
              <ChevronsRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default function UserManagementPage() {
  const [activeTab, setActiveTab] = useState<"users" | "roles">("users");
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showAddRoleModal, setShowAddRoleModal] = useState(false);

  // User search and pagination state
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [userCurrentPage, setUserCurrentPage] = useState(1);
  const userItemsPerPage = 5; // Number of users to show per page

  // Role search and pagination state
  const [roleSearchQuery, setRoleSearchQuery] = useState("");
  const [roleCurrentPage, setRoleCurrentPage] = useState(1);
  const roleItemsPerPage = 5; // Number of roles to show per page

  // Mock user data - expanded to demonstrate pagination
  const users: User[] = [
    {
      id: 1,
      username: "tennisadmin1",
      fullName: "Robert S",
      email: "robert123@tennisaustralia.com",
      phoneNumber: "+61 0554455555",
      role: "Master Admin",
      status: "Active",
    },
    {
      id: 2,
      username: "tennisadmin2",
      fullName: "Sub Admin",
      email: "tennisadmin1@tennisadmin.test",
      phoneNumber: "+61 9999999999",
      role: "Admin",
      status: "Active",
    },
    {
      id: 3,
      username: "dispatch",
      fullName: "Sub Admin",
      email: "profile.dispatch@tennisaustralia.com",
      phoneNumber: "+61 7799877718",
      role: "Dispatcher",
      status: "Active",
    },
    {
      id: 4,
      username: "driver1",
      fullName: "John Driver",
      email: "john.driver@tennisaustralia.com",
      phoneNumber: "+61 4444444444",
      role: "Passenger",
      status: "Active",
    },
    {
      id: 5,
      username: "driver2",
      fullName: "Jane Driver",
      email: "jane.driver@tennisaustralia.com",
      phoneNumber: "+61 5555555555",
      role: "Passenger",
      status: "Inactive",
    },
    {
      id: 6,
      username: "manager1",
      fullName: "Mike Manager",
      email: "mike.manager@tennisaustralia.com",
      phoneNumber: "+61 6666666666",
      role: "Admin",
      status: "Active",
    },
    {
      id: 7,
      username: "support1",
      fullName: "Sarah Support",
      email: "sarah.support@tennisaustralia.com",
      phoneNumber: "+61 7777777777",
      role: "Admin",
      status: "Active",
    },
    {
      id: 8,
      username: "analyst1",
      fullName: "Alex Analyst",
      email: "alex.analyst@tennisaustralia.com",
      phoneNumber: "+61 8888888888",
      role: "Passenger",
      status: "Active",
    },
    {
      id: 9,
      username: "coordinator1",
      fullName: "Chris Coordinator",
      email: "chris.coordinator@tennisaustralia.com",
      phoneNumber: "+61 9999999999",
      role: "Admin",
      status: "Active",
    },
    {
      id: 10,
      username: "supervisor1",
      fullName: "Sam Supervisor",
      email: "sam.supervisor@tennisaustralia.com",
      phoneNumber: "+61 1010101010",
      role: "Master Admin",
      status: "Active",
    },
    {
      id: 11,
      username: "assistant1",
      fullName: "Andy Assistant",
      email: "andy.assistant@tennisaustralia.com",
      phoneNumber: "+61 1111111111",
      role: "Passenger",
      status: "Inactive",
    },
    {
      id: 12,
      username: "operator1",
      fullName: "Olivia Operator",
      email: "olivia.operator@tennisaustralia.com",
      phoneNumber: "+61 1212121212",
      role: "Admin",
      status: "Active",
    },
  ];

  // Filter users based on search query
  const filteredUsers = users.filter((user) => {
    const query = userSearchQuery.toLowerCase();
    return (
      user.username.toLowerCase().includes(query) ||
      user.fullName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    );
  });

  // Get current page users
  const indexOfLastUser = userCurrentPage * userItemsPerPage;
  const indexOfFirstUser = indexOfLastUser - userItemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  // Mock role data - expanded to demonstrate pagination
  const roles: Role[] = [
    { id: 1, name: "Master Admin", code: "R00000001" },
    { id: 2, name: "Admin", code: "R00000002" },
    { id: 3, name: "Passenger", code: "R00000003" },
    { id: 4, name: "Dispatcher", code: "R00000004" },
    { id: 5, name: "Driver", code: "R00000005" },
    { id: 6, name: "Coordinator", code: "R00000006" },
    { id: 7, name: "Supervisor", code: "R00000007" },
    { id: 8, name: "Operator", code: "R00000008" },
    { id: 9, name: "Manager", code: "R00000009" },
    { id: 10, name: "Assistant", code: "R00000010" },
    { id: 11, name: "Analyst", code: "R00000011" },
    { id: 12, name: "Support", code: "R00000012" },
  ];

  // Filter roles based on search query
  const filteredRoles = roles.filter((role) => {
    const query = roleSearchQuery.toLowerCase();
    return (
      role.name.toLowerCase().includes(query) ||
      role.code.toLowerCase().includes(query)
    );
  });

  // Get current page roles
  const indexOfLastRole = roleCurrentPage * roleItemsPerPage;
  const indexOfFirstRole = indexOfLastRole - roleItemsPerPage;
  const currentRoles = filteredRoles.slice(indexOfFirstRole, indexOfLastRole);

  // Handle page change for users
  const handleUserPageChange = (pageNumber: number) => {
    setUserCurrentPage(pageNumber);
  };

  // Handle page change for roles
  const handleRolePageChange = (pageNumber: number) => {
    setRoleCurrentPage(pageNumber);
  };

  return (
    <div className="p-6">
      {/* Tab Navigation */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex space-x-6">
          <button
            className={`pb-3 px-1 ${
              activeTab === "users"
                ? "border-b-2 border-[#8eb50b] text-[#8eb50b] font-medium"
                : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("users")}
          >
            Manage Users
          </button>
          <button
            className={`pb-3 px-1 ${
              activeTab === "roles"
                ? "border-b-2 border-[#8eb50b] text-[#8eb50b] font-medium"
                : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("roles")}
          >
            Managing Roles
          </button>
        </div>
      </div>

      {/* Users Tab Content */}
      {activeTab === "users" && (
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-blue-600 mb-3">
              Manage Users
            </h2>
            <p className="text-gray-600">
              This section enables the admin to create and manage the user
              accounts. As the admin, you can view the list of users on the
              screen with details like user name, role name, email address,
              phone number, and action logs.
            </p>
          </div>

          {/* Search and Add User */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search users..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                value={userSearchQuery}
                onChange={(e) => {
                  setUserSearchQuery(e.target.value);
                  setUserCurrentPage(1); // Reset to first page on search
                }}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
            <button
              className="flex items-center gap-1 px-3 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09] transition-colors"
              onClick={() => setShowAddUserModal(true)}
            >
              <Plus className="h-4 w-4" />
              Add New
            </button>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto bg-white rounded-lg border border-gray-200 mb-8">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    User Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Full Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Phone Number
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">
                        {user.username}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {user.fullName}
                      </div>
                      <div className="text-xs text-gray-500">{user.role}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {user.phoneNumber}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center space-x-1">
                        <ActionButton
                          icon={ToggleLeft}
                          color="text-green-600"
                          tooltip={
                            user.status === "Active"
                              ? "Deactivate User"
                              : "Activate User"
                          }
                        />
                        <ActionButton
                          icon={FileEdit}
                          color="text-blue-600"
                          tooltip="Edit User"
                        />
                        <ActionButton
                          icon={Unlock}
                          color="text-yellow-600"
                          tooltip="Reset Password"
                          onClick={() => setShowResetPasswordModal(true)}
                        />
                        <ActionButton
                          icon={ClipboardList}
                          color="text-purple-600"
                          tooltip="Activity Logs"
                        />
                        <ActionButton
                          icon={UserX}
                          color="text-red-600"
                          tooltip="Delete User"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {currentUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-4 text-center text-gray-500"
                    >
                      No users found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination */}
            <Pagination
              totalItems={filteredUsers.length}
              itemsPerPage={userItemsPerPage}
              currentPage={userCurrentPage}
              onPageChange={handleUserPageChange}
            />
          </div>
        </div>
      )}

      {/* Roles Tab Content */}
      {activeTab === "roles" && (
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-blue-600 mb-3">
              Managing Roles
            </h2>
            <p className="text-gray-600">
              This section allows the admin to define a set of permissions that
              will apply to a user when the user is assigned to the role. The
              admin can create different roles in the system and assign basic
              permissions.
            </p>
          </div>

          {/* Search and Add Role */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search roles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                value={roleSearchQuery}
                onChange={(e) => {
                  setRoleSearchQuery(e.target.value);
                  setRoleCurrentPage(1); // Reset to first page on search
                }}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
            <button
              className="flex items-center gap-1 px-3 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09] transition-colors"
              onClick={() => setShowAddRoleModal(true)}
            >
              <Plus className="h-4 w-4" />
              Create New
            </button>
          </div>

          {/* Roles Table */}
          <div className="overflow-x-auto bg-white rounded-lg border border-gray-200 mb-8">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Role Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Role Code
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentRoles.map((role) => (
                  <tr key={role.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">
                        {role.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{role.code}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center space-x-1">
                        <ActionButton
                          icon={ToggleLeft}
                          color="text-green-600"
                          tooltip="Toggle Role Status"
                        />
                        <ActionButton
                          icon={FileEdit}
                          color="text-blue-600"
                          tooltip="Edit Role"
                        />
                        <ActionButton
                          icon={ShieldCheck}
                          color="text-purple-600"
                          tooltip="View Permissions"
                        />
                        <ActionButton
                          icon={UserCog}
                          color="text-indigo-600"
                          tooltip="Assign Users"
                        />
                        <ActionButton
                          icon={AlertCircle}
                          color="text-red-600"
                          tooltip="Delete Role"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {currentRoles.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-6 py-4 text-center text-gray-500"
                    >
                      No roles found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination for Roles */}
            <Pagination
              totalItems={filteredRoles.length}
              itemsPerPage={roleItemsPerPage}
              currentPage={roleCurrentPage}
              onPageChange={handleRolePageChange}
            />
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <Modal title="Add User" onClose={() => setShowAddUserModal(false)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name*
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name*
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country Code*
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]">
                <option value="+61">Australia (+61)</option>
                <option value="+1">United States (+1)</option>
                <option value="+44">United Kingdom (+44)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number*
              </label>
              <input
                type="tel"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email*
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role*
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]">
                <option value="">Select Role</option>
                <option value="admin">Master Admin</option>
                <option value="subadmin">Admin</option>
                <option value="passenger">Passenger</option>
                <option value="dispatcher">Dispatcher</option>
                <option value="driver">Driver</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Area*
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]">
                <option value="">Choose</option>
                <option value="melbourne">Melbourne</option>
                <option value="sydney">Sydney</option>
                <option value="brisbane">Brisbane</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end mt-6 space-x-3">
            <button
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={() => setShowAddUserModal(false)}
            >
              Cancel
            </button>
            <button className="px-4 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09]">
              Save
            </button>
          </div>
        </Modal>
      )}

      {/* Reset Password Modal */}
      {showResetPasswordModal && (
        <Modal
          title="Reset Password"
          onClose={() => setShowResetPasswordModal(false)}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password*
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password*
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
              />
            </div>
          </div>
          <div className="mt-6">
            <button
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              onClick={() => setShowResetPasswordModal(false)}
            >
              Done
            </button>
          </div>
        </Modal>
      )}

      {/* Add Role Modal */}
      {showAddRoleModal && (
        <Modal
          title="Create New Role"
          onClose={() => setShowAddRoleModal(false)}
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role Name*
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730] mb-4"
            />
          </div>
          <div className="border rounded-md overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Select Access
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  "Dashboard",
                  "Bookings",
                  "Passengers",
                  "Drivers",
                  "Vehicles",
                  "Manage Users",
                  "About Company",
                  "FAQs",
                  "Terms and Conditions",
                  "Privacy Policy",
                  "Contact Us",
                  "Manage Roles",
                ].map((permission, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-500">
                      {permission}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-right">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-[#8eb50b] focus:ring-[#bfd730] border-gray-300 rounded"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-6 space-x-3">
            <button
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={() => setShowAddRoleModal(false)}
            >
              Cancel
            </button>
            <button className="px-4 py-2 bg-[#8eb50b] text-white rounded-md hover:bg-[#7a9c09]">
              Save
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
