"use client";

import { useState } from "react";
import { Search, Edit, Check, X, ChevronLeft } from "lucide-react";

// Define the Privilege type
type Privilege = {
  id: number;
  name: string;
  description: string;
  roles: {
    masterAdmin: boolean;
    admin: boolean;
    passenger: boolean;
  };
  settings?: {
    maxPassengersCount: number;
    maxJourneysPerDay: number;
    maxWheelchairAllowed: number;
    maxChildseatAllowed: number;
    maxBabyseatAllowed: number;
  };
};

export default function PrivilegeAccessPage() {
  // State for editing privilege
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedPrivilege, setSelectedPrivilege] = useState<Privilege | null>(
    null
  );

  // State for search query
  const [searchQuery, setSearchQuery] = useState("");

  // Form state for the modal
  const [formState, setFormState] = useState({
    name: "",
    roles: {
      masterAdmin: true,
      admin: true,
      passenger: false,
    },
    maxPassengersCount: 4,
    maxJourneysPerDay: 3,
    maxWheelchairAllowed: 3,
    maxChildseatAllowed: 3,
    maxBabyseatAllowed: 2,
  });

  // Mock privilege data
  const [privileges, setPrivileges] = useState<Privilege[]>([
    {
      id: 1,
      name: "Dashboard Access",
      description: "Access to view dashboard and analytics",
      roles: {
        masterAdmin: true,
        admin: true,
        passenger: true,
      },
      settings: {
        maxPassengersCount: 4,
        maxJourneysPerDay: 3,
        maxWheelchairAllowed: 3,
        maxChildseatAllowed: 3,
        maxBabyseatAllowed: 2,
      },
    },
    {
      id: 2,
      name: "User Management",
      description: "Create, edit, and delete user accounts",
      roles: {
        masterAdmin: true,
        admin: false,
        passenger: false,
      },
      settings: {
        maxPassengersCount: 2,
        maxJourneysPerDay: 2,
        maxWheelchairAllowed: 1,
        maxChildseatAllowed: 1,
        maxBabyseatAllowed: 1,
      },
    },
    {
      id: 3,
      name: "Content Management",
      description: "Create, edit, and publish content",
      roles: {
        masterAdmin: true,
        admin: true,
        passenger: false,
      },
      settings: {
        maxPassengersCount: 3,
        maxJourneysPerDay: 2,
        maxWheelchairAllowed: 2,
        maxChildseatAllowed: 2,
        maxBabyseatAllowed: 1,
      },
    },
    {
      id: 4,
      name: "Vehicle Management",
      description: "Add, edit, and remove vehicles",
      roles: {
        masterAdmin: true,
        admin: true,
        passenger: false,
      },
      settings: {
        maxPassengersCount: 4,
        maxJourneysPerDay: 3,
        maxWheelchairAllowed: 3,
        maxChildseatAllowed: 3,
        maxBabyseatAllowed: 2,
      },
    },
    {
      id: 5,
      name: "Report Generation",
      description: "Generate and export system reports",
      roles: {
        masterAdmin: true,
        admin: true,
        passenger: false,
      },
      settings: {
        maxPassengersCount: 4,
        maxJourneysPerDay: 3,
        maxWheelchairAllowed: 3,
        maxChildseatAllowed: 3,
        maxBabyseatAllowed: 2,
      },
    },
  ]);

  // Filtered privileges based on search query
  const filteredPrivileges = privileges.filter((privilege) => {
    const query = searchQuery.toLowerCase();
    return (
      privilege.name.toLowerCase().includes(query) ||
      privilege.description.toLowerCase().includes(query)
    );
  });

  // Handle edit button click
  const handleEditClick = (privilege: Privilege) => {
    setSelectedPrivilege(privilege);
    setFormState({
      name: privilege.name,
      roles: { ...privilege.roles },
      maxPassengersCount: privilege.settings?.maxPassengersCount || 4,
      maxJourneysPerDay: privilege.settings?.maxJourneysPerDay || 3,
      maxWheelchairAllowed: privilege.settings?.maxWheelchairAllowed || 3,
      maxChildseatAllowed: privilege.settings?.maxChildseatAllowed || 3,
      maxBabyseatAllowed: privilege.settings?.maxBabyseatAllowed || 2,
    });
    setShowEditModal(true);
  };

  // Handle save button click
  const handleSaveClick = () => {
    if (!selectedPrivilege) return;

    setPrivileges(
      privileges.map((privilege) => {
        if (privilege.id === selectedPrivilege.id) {
          return {
            ...privilege,
            name: formState.name,
            roles: formState.roles,
            settings: {
              maxPassengersCount: formState.maxPassengersCount,
              maxJourneysPerDay: formState.maxJourneysPerDay,
              maxWheelchairAllowed: formState.maxWheelchairAllowed,
              maxChildseatAllowed: formState.maxChildseatAllowed,
              maxBabyseatAllowed: formState.maxBabyseatAllowed,
            },
          };
        }
        return privilege;
      })
    );
    setShowEditModal(false);
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: unknown) => {
    setFormState({
      ...formState,
      [field]: value,
    });
  };

  // Handle role toggle
  const handleRoleToggle = (role: keyof typeof formState.roles) => {
    setFormState({
      ...formState,
      roles: {
        ...formState.roles,
        [role]: !formState.roles[role],
      },
    });
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Privilege Access</h2>
      </div>

      {/* Search */}
      <div className="relative w-full md:w-64 mb-6">
        <input
          type="text"
          placeholder="Search privileges..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
      </div>

      {/* Privileges table */}
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200 mb-6">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Privilege
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Master Admin
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Admin
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Passenger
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
            {filteredPrivileges.map((privilege) => (
              <tr key={privilege.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-[#8eb50b] mr-2"></div>
                    <div className="font-medium text-gray-900">
                      {privilege.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-500">
                    {privilege.description}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {privilege.roles.masterAdmin ? (
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  ) : (
                    <X className="h-5 w-5 text-red-500 mx-auto" />
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {privilege.roles.admin ? (
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  ) : (
                    <X className="h-5 w-5 text-red-500 mx-auto" />
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {privilege.roles.passenger ? (
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  ) : (
                    <X className="h-5 w-5 text-red-500 mx-auto" />
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <button
                    onClick={() => handleEditClick(privilege)}
                    className="text-blue-600 hover:text-blue-900"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredPrivileges.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                  No privileges found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {showEditModal && selectedPrivilege && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="mr-2 text-gray-500 hover:text-gray-700"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <h3 className="text-lg font-medium">
                  Passenger Privilege Settings
                </h3>
              </div>
              <button
                onClick={handleSaveClick}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Save
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Privilege Name */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Privilege*
                </label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                />
              </div>

              {/* Role Permissions */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-4">
                  ROLE PERMISSIONS
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Master Admin
                    </label>
                    <div className="relative inline-block w-10 mr-2 align-middle select-none">
                      <input
                        type="checkbox"
                        id="toggle-master-admin"
                        className="sr-only"
                        checked={formState.roles.masterAdmin}
                        onChange={() => handleRoleToggle("masterAdmin")}
                      />
                      <label
                        htmlFor="toggle-master-admin"
                        className={`block overflow-hidden h-6 rounded-full cursor-pointer ${
                          formState.roles.masterAdmin
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`block h-6 w-6 rounded-full bg-white transform transition-transform ${
                            formState.roles.masterAdmin
                              ? "translate-x-4"
                              : "translate-x-0"
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Admin
                    </label>
                    <div className="relative inline-block w-10 mr-2 align-middle select-none">
                      <input
                        type="checkbox"
                        id="toggle-admin"
                        className="sr-only"
                        checked={formState.roles.admin}
                        onChange={() => handleRoleToggle("admin")}
                      />
                      <label
                        htmlFor="toggle-admin"
                        className={`block overflow-hidden h-6 rounded-full cursor-pointer ${
                          formState.roles.admin ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`block h-6 w-6 rounded-full bg-white transform transition-transform ${
                            formState.roles.admin
                              ? "translate-x-4"
                              : "translate-x-0"
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Passenger
                    </label>
                    <div className="relative inline-block w-10 mr-2 align-middle select-none">
                      <input
                        type="checkbox"
                        id="toggle-passenger"
                        className="sr-only"
                        checked={formState.roles.passenger}
                        onChange={() => handleRoleToggle("passenger")}
                      />
                      <label
                        htmlFor="toggle-passenger"
                        className={`block overflow-hidden h-6 rounded-full cursor-pointer ${
                          formState.roles.passenger
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`block h-6 w-6 rounded-full bg-white transform transition-transform ${
                            formState.roles.passenger
                              ? "translate-x-4"
                              : "translate-x-0"
                          }`}
                        ></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Permissions Section */}
              <div className="mb-4">
                <h4 className="font-medium text-gray-800 mb-4">
                  SELECT PERMISSIONS
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Passengers Count Per Journey*
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                      value={formState.maxPassengersCount}
                      onChange={(e) =>
                        handleInputChange(
                          "maxPassengersCount",
                          Number.parseInt(e.target.value)
                        )
                      }
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Number Of Journey Per Day*
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                      value={formState.maxJourneysPerDay}
                      onChange={(e) =>
                        handleInputChange(
                          "maxJourneysPerDay",
                          Number.parseInt(e.target.value)
                        )
                      }
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Wheelchair Allowed Per Journey*
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                      value={formState.maxWheelchairAllowed}
                      onChange={(e) =>
                        handleInputChange(
                          "maxWheelchairAllowed",
                          Number.parseInt(e.target.value)
                        )
                      }
                    >
                      {[0, 1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Childseat Allowed Per Journey*
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                      value={formState.maxChildseatAllowed}
                      onChange={(e) =>
                        handleInputChange(
                          "maxChildseatAllowed",
                          Number.parseInt(e.target.value)
                        )
                      }
                    >
                      {[0, 1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Babyseat Allowed Per Journey*
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#bfd730]"
                      value={formState.maxBabyseatAllowed}
                      onChange={(e) =>
                        handleInputChange(
                          "maxBabyseatAllowed",
                          Number.parseInt(e.target.value)
                        )
                      }
                    >
                      {[0, 1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
