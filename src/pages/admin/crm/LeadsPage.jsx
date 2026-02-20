import React, { useState, useEffect } from "react";
import {
  BarChart3,
  MoreVertical,
  MessageCircle,
  Eye,
  Edit,
  Trash,
  UserCheck,
  XCircle,
  Shuffle,
  ChevronRight,
} from "lucide-react";
import LeadsSummary from "./LeadsSummary";

// Import Components & Data
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { LeadsData } from "@/data";
import DataTable from "@/components/ui/DataTable";
import LeadDetailDrawer from "@/components/layouts/LeadDetailDrawer";
import LeadFormModal from "@/modals/LeadFormModal";
import LeadsToolbar from "./LeadsToolbar";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import QuickChatDrawer from "./QuickChatDrawer";

const LeadsPage = () => {
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'board'
  const [showSummary, setShowSummary] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPeriod, setFilterPeriod] = useState("All Time");
  const [filterProgram, setFilterProgram] = useState("All Programs");
  const [filterPriority, setFilterPriority] = useState("All Priorities");
  const [leads, setLeads] = useState(LeadsData); // Ubah data statis menjadi state
  const [isModalOpen, setIsModalOpen] = useState(false); // State untuk kontrol modal
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [activeChatLead, setActiveChatLead] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeLeadAction, setActiveLeadAction] = useState(null); // For action menu
  const [editingLead, setEditingLead] = useState(null); // For editing lead

  // Filter Logic
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.programInterest.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProgram =
      filterProgram === "All Programs" ||
      lead.programInterest === filterProgram;

    const matchesPriority =
      filterPriority === "All Priorities" || lead.priority === filterPriority;

    // Period Filter Logic
    let matchesPeriod = true;
    const leadDate = new Date(lead.createdAt);
    const today = new Date();

    if (filterPeriod === "Last 7 Days") {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);
      matchesPeriod = leadDate >= sevenDaysAgo;
    } else if (filterPeriod === "This Month") {
      matchesPeriod =
        leadDate.getMonth() === today.getMonth() &&
        leadDate.getFullYear() === today.getFullYear();
    }

    return matchesSearch && matchesProgram && matchesPriority && matchesPeriod;
  });

  // Effect to close action menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeLeadAction && !event.target.closest(`[data-menu-id]`)) {
        setActiveLeadAction(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [activeLeadAction]);

  // Helper function for Smart Alert
  const needsFollowUp = (lead) => {
    if (lead.status !== "New") return false;
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    return new Date(lead.createdAt) < twoDaysAgo;
  };

  // Helper for source abbreviation
  const getSourceAbbreviation = (source) => {
    const map = {
      "Instagram Ads": "IG Ads",
      Facebook: "FB",
      Referral: "Reff",
      "Walk-in": "Walk-in",
    };
    return map[source] || source;
  };

  // Helper for priority badge color
  const getPriorityBadgeType = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      case "low":
      default:
        return "default";
    }
  };

  // Helper for Health Indicator (Days since last contact)
  const getDaysDiff = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = today - date;
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  // Handler for saving a lead (add or edit)
  const handleSaveLead = (formData, leadId) => {
    if (leadId) {
      // Update existing lead
      setLeads(
        leads.map((l) =>
          l.id === leadId ? { ...l, ...formData, id: leadId } : l,
        ),
      );
    } else {
      // Add new lead
      const newLead = {
        id: Date.now(),
        ...formData,
        status: "New",
        createdAt: new Date().toISOString().split("T")[0],
        testDate: null,
        lastContactedAt: null,
      };
      setLeads([newLead, ...leads]);
    }
    setEditingLead(null);
  };

  // Handler for opening the detail drawer
  const handleLeadClick = (lead) => {
    setSelectedLead(lead);
    setIsDrawerOpen(true);
    setActiveLeadAction(null);
  };

  // Handler for opening the edit modal
  const handleEditClick = (lead) => {
    setEditingLead(lead);
    setIsModalOpen(true);
    setActiveLeadAction(null);
  };

  // Handler for deleting a lead
  const handleDelete = (leadId) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus lead ini?")) {
      setLeads(leads.filter((l) => l.id !== leadId));
    }
    setActiveLeadAction(null);
  };

  const handleStatusChange = (leadId, newStatus) => {
    setLeads(
      leads.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l)),
    );
    setActiveLeadAction(null);
  };

  // Handler for opening the chat drawer
  const handleChatClick = (lead) => {
    setActiveChatLead(lead);
    setIsChatOpen(true);
  };

  // --- Drag and Drop Logic ---
  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    // If dropped outside a droppable area or no destination
    if (!destination) {
      return;
    }

    // If dropped in the same place
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Find the lead that was dragged
    const draggedLead = leads.find((lead) => String(lead.id) === draggableId);
    if (!draggedLead) {
      return;
    }

    // Create a mutable copy of the leads array to work with
    const newLeads = Array.from(leads);

    // Case 1: Moving within the same column (reordering)
    if (source.droppableId === destination.droppableId) {
      // Filter leads belonging to the source column
      const leadsInSourceColumn = newLeads.filter(
        (l) => l.status === source.droppableId,
      );
      // Remove the dragged lead from its original position in this filtered list
      const [removed] = leadsInSourceColumn.splice(source.index, 1);
      // Insert the dragged lead into its new position in this filtered list
      leadsInSourceColumn.splice(destination.index, 0, removed);

      // Reconstruct the full leads array by merging the reordered column back
      const updatedLeads = newLeads.map((lead) => {
        const reordered = leadsInSourceColumn.find((l) => l.id === lead.id);
        return reordered || lead; // Use reordered lead if found, otherwise original
      });
      setLeads(updatedLeads);
    } else {
      // Case 2: Moving to a different column (status change)
      // Update the status of the dragged lead
      const updatedLead = { ...draggedLead, status: destination.droppableId };
      // Replace the old lead with the updated one in the global leads array
      setLeads(
        newLeads.map((l) => (l.id === draggedLead.id ? updatedLead : l)),
      );
    }
    setActiveLeadAction(null); // Close any open action menus
  };

  // Definisi Kolom Pipeline Sesuai SRD
  const pipelineStatuses = [
    { key: "New", label: "New Leads", color: "border-blue-500" },
    { key: "Contacted", label: "Contacted", color: "border-yellow-500" },
    {
      key: "Placement Test Scheduled",
      label: "Test Scheduled",
      color: "border-purple-500",
    },
    { key: "Tested", label: "Tested", color: "border-indigo-500" },
    { key: "Converted", label: "Converted", color: "border-green-500" },
    { key: "Lost", label: "Lost", color: "border-red-500" },
  ];

  // Sub-component for menu items to keep JSX clean
  const MenuItem = ({ icon: Icon, text, onClick, className = "" }) => (
    <li>
      <button
        onClick={onClick}
        className={`w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 ${className}`}
      >
        {Icon && <Icon size={16} className="mr-3 flex-shrink-0" />}
        <span>{text}</span>
      </button>
    </li>
  );

  // --- DataTable Columns Definition ---
  const leadColumns = [
    {
      header: "Nama Lead",
      accessor: "name",
      render: (lead) => (
        <div className="font-medium text-gray-900">
          <div className="flex items-center gap-2">
            {needsFollowUp(lead) && (
              <span
                className="w-2.5 h-2.5 bg-red-500 rounded-full flex-shrink-0"
                title="Needs Follow-up"
              ></span>
            )}
            <span>{lead.name}</span>
          </div>
          {lead.age < 17 && lead.parentName && (
            <div className="text-xs text-gray-500 font-normal">
              Parent: {lead.parentName}
            </div>
          )}
          <div className="text-xs text-gray-500 font-normal">
            Admin: {lead.assignedAdmin}
          </div>
          <div className="text-xs text-gray-400 mt-1 font-normal">
            Source: <span className="font-medium">{lead.source}</span>
          </div>
        </div>
      ),
    },
    {
      header: "Program",
      accessor: "programInterest",
      className: "text-gray-600",
    },
    {
      header: "Status & Health",
      accessor: "status",
      render: (lead) => {
        const daysDiff = getDaysDiff(lead.lastContactedAt);
        const isHealthy = daysDiff !== null && daysDiff <= 3;

        return (
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-start gap-1.5">
              <Badge>{lead.status}</Badge>
              <Badge type={getPriorityBadgeType(lead.priority)}>
                {lead.priority}
              </Badge>
            </div>
            {/* Health Indicator */}
            <div
              className={`w-3 h-3 rounded-full shadow-sm ${
                isHealthy ? "bg-green-500" : "bg-red-500 animate-pulse"
              }`}
              title={
                daysDiff !== null
                  ? `Last contact: ${daysDiff} days ago`
                  : "Belum pernah dihubungi"
              }
            ></div>
          </div>
        );
      },
    },
    {
      header: "Tanggal Masuk",
      accessor: "createdAt",
      className: "text-gray-500",
    },
    {
      header: "Aksi",
      accessor: "action",
      className: "text-right",
      render: (lead) => {
        const isMenuOpen = activeLeadAction === lead.id;

        return (
          <div className="relative" data-menu-id={lead.id}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLeadAction(isMenuOpen ? null : lead.id);
              }}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
            >
              <MoreVertical size={18} />
            </button>

            {isMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-100 z-50 py-1"
                onClick={(e) => e.stopPropagation()}
              >
                <ul>
                  {/* Standard Actions */}
                  <MenuItem
                    icon={Eye}
                    text="Lihat Detail"
                    onClick={() => handleLeadClick(lead)}
                  />
                  <MenuItem
                    icon={Edit}
                    text="Edit Lead"
                    onClick={() => handleEditClick(lead)}
                  />

                  {/* Shortcut Actions */}
                  <MenuItem
                    icon={MessageCircle}
                    text="Kirim Pesan"
                    onClick={() => handleChatClick(lead)}
                  />

                  {/* Status Change Sub-menu */}
                  <li className="relative group">
                    <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <span className="flex items-center">
                        <Shuffle size={16} className="mr-3" />
                        Ubah Status
                      </span>
                      <ChevronRight size={16} />
                    </button>
                    <div className="absolute hidden group-hover:block right-full top-0 mr-1 w-48 bg-white rounded-md shadow-lg border border-gray-100 z-50 py-1">
                      <ul>
                        {pipelineStatuses.map((status) => (
                          <MenuItem
                            key={status.key}
                            text={status.label}
                            onClick={() =>
                              handleStatusChange(lead.id, status.key)
                            }
                          />
                        ))}
                      </ul>
                    </div>
                  </li>

                  <div className="my-1 h-px bg-gray-100" />

                  {/* Conditional Actions */}
                  {(lead.status === "Tested" ||
                    lead.status === "Contacted") && (
                    <MenuItem
                      icon={UserCheck}
                      text="Konversi ke Siswa"
                      onClick={() => alert("Converting!")}
                      className="text-green-600"
                    />
                  )}
                  {lead.status !== "Lost" && lead.status !== "Converted" && (
                    <MenuItem
                      icon={XCircle}
                      text="Tandai Gagal (Lost)"
                      onClick={() => handleStatusChange(lead.id, "Lost")}
                      className="text-orange-600"
                    />
                  )}
                  <MenuItem
                    icon={Trash}
                    text="Hapus Lead"
                    onClick={() => handleDelete(lead.id)}
                    className="text-red-600"
                  />
                </ul>
              </div>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* --- PAGE HEADER --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Leads Pipeline</h1>
          <p className="text-sm text-gray-500">
            Kelola prospek siswa dari masuk hingga closing.
          </p>
        </div>
      </div>

      {/* --- TOOLBAR --- */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-grow w-full">
          <LeadsToolbar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onNewLeadClick={() => setIsModalOpen(true)}
            filterPeriod={filterPeriod}
            setFilterPeriod={setFilterPeriod}
            filterProgram={filterProgram}
            setFilterProgram={setFilterProgram}
            filterPriority={filterPriority}
            setFilterPriority={setFilterPriority}
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowSummary(!showSummary)}
          className={`flex-shrink-0 whitespace-nowrap ${showSummary ? "bg-blue-50 text-blue-700 border-blue-200" : "text-gray-600 hover:bg-gray-100"}`}
        >
          <BarChart3 size={16} className="mr-2" />
          Lihat Ringkasan
        </Button>
      </div>

      {/* --- SUMMARY SECTION (Conditional) --- */}
      {showSummary && <LeadsSummary />}

      {/* --- CONTENT AREA --- */}
      {viewMode === "list" ? (
        /* === LIST VIEW (TABLE) === */
        <DataTable
          data={filteredLeads}
          columns={leadColumns}
          onRowClick={handleLeadClick}
        />
      ) : (
        /* === BOARD VIEW (KANBAN) === */
        <div className="flex overflow-x-auto pb-4 gap-4 h-[calc(100vh-220px)]">
          <DragDropContext onDragEnd={onDragEnd}>
            {pipelineStatuses.map((status) => {
              // Filter leads per kolom status
              const leadsInStatus = filteredLeads.filter(
                (l) => l.status === status.key,
              );

              return (
                <Droppable droppableId={status.key} key={status.key}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`min-w-[300px] flex flex-col h-full rounded-lg transition-colors duration-200 ${
                        snapshot.isDraggingOver
                          ? "bg-gray-200"
                          : "bg-gray-100/50"
                      }`}
                    >
                      {/* Column Header */}
                      <div
                        className={`flex items-center justify-between p-3 bg-white rounded-t-lg border-t-4 ${status.color} shadow-sm mb-2`}
                      >
                        <h3 className="font-bold text-gray-700 text-sm">
                          {status.label}
                        </h3>
                        <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">
                          {leadsInStatus.length}
                        </span>
                      </div>

                      {/* Cards Container */}
                      <div className="flex-1 p-2 space-y-3 overflow-y-auto">
                        {leadsInStatus.map((lead, index) => {
                          const followUpNeeded = needsFollowUp(lead);
                          return (
                            <Draggable
                              key={lead.id}
                              draggableId={String(lead.id)}
                              index={index}
                            >
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={`bg-white p-3 rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-primary transition-all cursor-pointer group relative ${
                                    followUpNeeded ? "border-red-400" : ""
                                  } ${
                                    snapshot.isDragging
                                      ? "rotate-2 shadow-xl"
                                      : ""
                                  }`}
                                  onClick={() => handleLeadClick(lead)}
                                >
                                  {followUpNeeded && (
                                    <div
                                      className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-red-500 rounded-full ring-2 ring-white"
                                      title="Needs Follow-up"
                                    ></div>
                                  )}

                                  <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-gray-800 text-sm pr-4">
                                      {lead.name}
                                    </h4>
                                    <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                      {getSourceAbbreviation(lead.source)}
                                    </span>
                                  </div>

                                  {lead.age < 17 && lead.parentName && (
                                    <p className="text-xs text-gray-500 mb-2">
                                      Parent: {lead.parentName}
                                    </p>
                                  )}

                                  <p className="text-xs text-primary mb-2 font-medium bg-primary-light/20 inline-block px-1.5 py-0.5 rounded">
                                    {lead.programInterest}
                                  </p>

                                  <div className="mt-3 pt-2 border-t border-gray-100">
                                    {lead.status === "New" &&
                                    lead.assignedAdmin === "-" ? (
                                      <Button
                                        variant="outline"
                                        className="w-full py-1 text-xs"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          alert(`Claiming lead: ${lead.name}`);
                                        }}
                                      >
                                        Claim Lead
                                      </Button>
                                    ) : (
                                      <div className="flex items-end justify-between text-xs">
                                        <div>
                                          <p className="text-gray-500">
                                            <span className="font-medium">
                                              Admin:
                                            </span>{" "}
                                            {lead.assignedAdmin}
                                          </p>
                                          <div className="mt-1">
                                            <Badge
                                              type={getPriorityBadgeType(
                                                lead.priority,
                                              )}
                                              className="px-1.5 py-0.5 text-[10px]"
                                            >
                                              {lead.priority}
                                            </Badge>
                                          </div>
                                        </div>
                                        <button
                                          className="p-2 text-green-500 hover:bg-green-50 rounded-full -mr-2 -mb-1"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleChatClick(lead);
                                          }}
                                          title="Chat on WhatsApp"
                                        >
                                          <MessageCircle size={18} />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          );
                        })}

                        {/* Placeholder for Droppable */}
                        {provided.placeholder}

                        {/* Empty State per Column */}
                        {leadsInStatus.length === 0 && (
                          <div className="text-center py-4 text-xs text-gray-400 border border-dashed border-gray-300 rounded-lg">
                            Kosong
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Droppable>
              );
            })}
          </DragDropContext>
        </div>
      )}

      {/* --- MODAL INTEGRATION --- */}
      <LeadFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingLead(null);
        }}
        onSubmit={handleSaveLead}
        initialData={editingLead}
      />

      {/* --- DRAWER INTEGRATION --- */}
      <LeadDetailDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        lead={selectedLead}
      />

      {/* --- CHAT DRAWER INTEGRATION --- */}
      <QuickChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        lead={activeChatLead}
      />
    </div>
  );
};

export default LeadsPage;
