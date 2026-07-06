"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import {
  GripVertical,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  UserPlus,
  XCircle,
  ChevronRight as ChevronRightSmall,
  Info,
  X,
  FileText
} from "lucide-react";

// --- Types & Interfaces ---

export type TagColor = "sage" | "butter" | "sky" | "coral";

export interface Customer {
  id: string;
  name: string;
  tag: string;
  tagColor: TagColor;
  status: string; // 'queue', date string, 'rejected', or 'reassigned'
  assignee?: string;
  bullets: string[];
  transcript?: string;
}

export interface CalendarDay {
  dateString: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday?: boolean;
}

interface ContextMenuState {
  mouseX: number;
  mouseY: number;
  customerId: string;
}

// --- Mock Data ---

const TEAM_MEMBERS = ["Janet", "Shawn", "Gen", "Derek"];

const MOCK_TRANSCRIPT = `Agent: Thank you for calling The Good Place Financial, this is Janet. How can I help you today?
Customer: Hi Janet, I'm calling to check on the status of my recent application. I submitted some additional documents yesterday.
Agent: I can certainly help with that. Pulling up your file now... Yes, I see the uploaded W-2s and the updated identification forms. They look perfect. 
Customer: Oh great. So what's the next step?
Agent: We just need one of our senior underwriters to review the structural report for the property. I'm going to put this in the queue to be scheduled for a final review. You should have a decision by next week.
Customer: That's a relief. Thank you!`;

const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "c-1",
    name: "Eleanor Shellstrop",
    tag: "Mortgage",
    tagColor: "sage",
    status: "queue",
    bullets: ["Credit: Excellent (780)", "Income: Verified", "LTV: 80%"],
    transcript: MOCK_TRANSCRIPT,
  },
  {
    id: "c-2",
    name: "Chidi Anagonye",
    tag: "Personal Loan",
    tagColor: "butter",
    status: "queue",
    bullets: ["Credit: Good (720)", "Missing ID Docs", "Risk: Low"],
    transcript: "Agent: Left voicemail requesting secondary form of ID (Passport or Driver's License).\n\nCustomer: Called back, stated he could not decide which ID to send, experienced a stomach ache, and hung up.",
  },
  {
    id: "c-3",
    name: "Jason Mendoza",
    tag: "Auto Loan",
    tagColor: "sky",
    status: "queue",
    bullets: ["Credit: Fair (610)", "Income: Unverified", "High Priority"],
    transcript: "Customer: I need a loan for a 60-foot customized monster truck. \nAgent: Sir, this is a standard auto loan application.\nCustomer: Yeah, but it has flames painted on the side. That increases the value, right?",
  },
  {
    id: "c-4",
    name: "Tahani Al-Jamil",
    tag: "Wealth Mgmt",
    tagColor: "sage",
    status: "2026-06-16",
    bullets: ["High Net Worth", "KYC: Completed", "VIP Client"],
    transcript: "Agent: Reviewing the portfolio, everything looks exceptionally well-managed.\nCustomer: Yes, my dear friend Elon helped me set it up at a gala last Tuesday. I just need it moved to a more... exclusive tier.",
  },
  {
    id: "c-5",
    name: "Michael",
    tag: "Mortgage",
    tagColor: "sage",
    status: "2026-06-10",
    bullets: ["Architect", "Needs structural review"],
    transcript: MOCK_TRANSCRIPT,
  },
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarScheduler() {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [infoModalCustomer, setInfoModalCustomer] = useState<Customer | null>(null);

  // Generate a mock month (June 2026)
  const calendarDays = useMemo<CalendarDay[]>(() => {
    const days: CalendarDay[] = [];
    days.push({ dateString: "2026-05-31", dayNumber: 31, isCurrentMonth: false });
    
    for (let i = 1; i <= 30; i++) {
      const dayStr = i < 10 ? `0${i}` : `${i}`;
      days.push({
        dateString: `2026-06-${dayStr}`,
        dayNumber: i,
        isCurrentMonth: true,
        isToday: i === 12,
      });
    }

    for (let i = 1; i <= 4; i++) {
      const dayStr = i < 10 ? `0${i}` : `${i}`;
      days.push({ dateString: `2026-07-${dayStr}`, dayNumber: i, isCurrentMonth: false });
    }
    return days;
  }, []);

  // --- Context Menu Handlers ---
  const handleContextMenu = (e: React.MouseEvent, customerId: string) => {
    e.preventDefault();
    const menuWidth = 200; 
    const xPos = e.clientX + menuWidth > window.innerWidth ? window.innerWidth - menuWidth - 10 : e.clientX;
    
    setContextMenu({
      mouseX: xPos,
      mouseY: e.clientY,
      customerId,
    });
  };

  const closeContextMenu = () => setContextMenu(null);

  useEffect(() => {
    window.addEventListener('scroll', closeContextMenu);
    window.addEventListener('resize', closeContextMenu);
    return () => {
      window.removeEventListener('scroll', closeContextMenu);
      window.removeEventListener('resize', closeContextMenu);
    };
  }, []);

  const updateCustomerStatus = (status: string, assignee?: string) => {
    if (!contextMenu) return;
    
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === contextMenu.customerId
          ? { ...c, status, assignee: assignee || undefined }
          : c
      )
    );
    closeContextMenu();
  };

  const openInfoModal = () => {
    if (!contextMenu) return;
    const customer = customers.find(c => c.id === contextMenu.customerId);
    if (customer) {
      setInfoModalCustomer(customer);
    }
    closeContextMenu();
  };

  // --- Drag & Drop Handler ---
  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    setCustomers((prev) => {
      const newCustomers = [...prev];
      const draggedIndex = newCustomers.findIndex((c) => c.id === draggableId);
      const [draggedCustomer] = newCustomers.splice(draggedIndex, 1);

      draggedCustomer.status = destination.droppableId;

      const destColumnCustomers = newCustomers.filter(
        (c) => c.status === destination.droppableId
      );

      if (destination.index >= destColumnCustomers.length) {
        newCustomers.push(draggedCustomer);
      } else {
        const customerAtDest = destColumnCustomers[destination.index];
        const globalInsertIndex = newCustomers.findIndex(
          (c) => c.id === customerAtDest.id
        );
        newCustomers.splice(globalInsertIndex, 0, draggedCustomer);
      }

      return newCustomers;
    });
  };

  const getCustomersByStatus = (status: string) =>
    customers.filter((c) => c.status === status);

  const getTagClasses = (color: TagColor): string => {
    const map: Record<TagColor, string> = {
      sage: "bg-brand-sage-soft text-brand-sage",
      butter: "bg-brand-butter-soft text-brand-butter",
      sky: "bg-brand-sky-soft text-brand-sky",
      coral: "bg-brand-coral-soft text-brand-coral",
    };
    return map[color] || map.sage;
  };

  // --- Draggable Card Component ---
  const CustomerDraggable = ({
    customer,
    index,
    isCalendarView,
  }: {
    customer: Customer;
    index: number;
    isCalendarView: boolean;
  }) => (
    <Draggable draggableId={customer.id} index={index}>
      {(provided, snapshot) => {
        // Compact "event pill" for Calendar view
        if (isCalendarView) {
          return (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              onContextMenu={(e) => handleContextMenu(e, customer.id)}
              className={`mb-1 truncate rounded px-2 py-1 text-[11px] font-semibold transition-all cursor-context-menu
                ${getTagClasses(customer.tagColor)}
                ${snapshot.isDragging ? "ring-2 ring-brand-sage/40 scale-105 z-50 opacity-100" : "hover:opacity-80"}
              `}
              style={provided.draggableProps.style}
            >
              {customer.name}
            </div>
          );
        }

        // Standard Full Card view for the Queue
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onContextMenu={(e) => handleContextMenu(e, customer.id)}
            className={`group relative mb-3 flex flex-col gap-3 rounded-brand-md border-brand-line bg-brand-white p-4 transition-all cursor-context-menu
              ${
                snapshot.isDragging
                  ? "z-50 ring-2 ring-brand-sage/20 rotate-1 scale-105"
                  : ""
              }
            `}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 text-brand-ink-faint transition-colors group-hover:text-brand-ink-soft cursor-grab active:cursor-grabbing" />
                <h4 className="font-heading text-base font-medium text-brand-ink">
                  {customer.name}
                </h4>
              </div>
              <span
                className={`rounded-brand-pill px-2.5 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider ${getTagClasses(
                  customer.tagColor
                )}`}
              >
                {customer.tag}
              </span>
            </div>
            <ul className="ml-6 flex flex-col gap-1.5">
              {customer.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 font-body text-xs text-brand-ink-soft"
                >
                  <div className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-brand-line" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            
            {/* Context Menu Trigger for standard clickers */}
            <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
              <button 
                onClick={(e) => { e.stopPropagation(); handleContextMenu(e, customer.id); }}
                className="rounded p-1 text-brand-ink-faint hover:bg-brand-surface hover:text-brand-ink-soft"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      }}
    </Draggable>
  );

  return (
    <div className="w-full rounded-brand-lg bg-brand-surface p-8 relative">
      
      {/* --- Context Menu Overlay --- */}
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={closeContextMenu} onContextMenu={(e) => { e.preventDefault(); closeContextMenu(); }} />
          <div
            className="fixed z-50 flex w-48 flex-col rounded-md border border-brand-line bg-brand-white p-1.5 shadow-xl"
            style={{ top: contextMenu.mouseY, left: contextMenu.mouseX }}
          >
            <div className="px-2 pb-2 pt-1 font-heading text-xs uppercase tracking-wider text-brand-ink-faint border-b border-brand-line mb-1">
              Actions
            </div>

            {/* Info Option */}
            <button
              onClick={openInfoModal}
              className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-body text-sm text-brand-ink hover:bg-brand-surface transition-colors mb-1"
            >
              <Info className="h-4 w-4 text-brand-ink-soft" />
              View Details
            </button>
            
            {/* Reassign Flyout */}
            <div className="group relative flex w-full cursor-pointer items-center justify-between rounded px-2 py-1.5 text-left font-body text-sm text-brand-ink hover:bg-brand-surface">
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-brand-sky" />
                Reassign
              </div>
              <ChevronRightSmall className="h-4 w-4 text-brand-ink-faint" />
              
              <div className="absolute left-full top-0 ml-1 hidden w-36 flex-col rounded-md border border-brand-line bg-brand-white p-1.5 shadow-lg group-hover:flex">
                 <div className="px-2 pb-1 pt-0.5 font-heading text-[10px] uppercase tracking-wider text-brand-ink-faint">
                    Team Members
                 </div>
                 {TEAM_MEMBERS.map((member) => (
                    <button
                      key={member}
                      onClick={() => updateCustomerStatus("reassigned", member)}
                      className="w-full rounded px-2 py-1.5 text-left font-body text-sm text-brand-ink hover:bg-brand-sky-soft hover:text-brand-sky transition-colors"
                    >
                      {member}
                    </button>
                 ))}
              </div>
            </div>
            
            {/* Reject Option */}
            <button
              onClick={() => updateCustomerStatus("rejected")}
              className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-body text-sm text-brand-coral hover:bg-brand-coral-soft transition-colors mt-1"
            >
              <XCircle className="h-4 w-4" />
              Reject Application
            </button>
          </div>
        </>
      )}

      {/* --- Detail/Transcript Modal --- */}
      {infoModalCustomer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-ink/40 p-4 backdrop-blur-sm">
          <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded-brand-lg bg-brand-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-brand-line p-6 pb-4">
              <div>
                <h3 className="font-heading text-2xl text-brand-ink">{infoModalCustomer.name}</h3>
                <div className="mt-2 flex items-center gap-3">
                  <span className={`rounded-brand-pill px-2.5 py-0.5 font-body text-xs font-bold uppercase tracking-wider ${getTagClasses(infoModalCustomer.tagColor)}`}>
                    {infoModalCustomer.tag}
                  </span>
                  <span className="font-body text-sm text-brand-ink-soft">
                    Status: <span className="font-medium text-brand-ink">{infoModalCustomer.status === 'queue' ? 'In Queue' : infoModalCustomer.status}</span>
                  </span>
                  {infoModalCustomer.assignee && (
                    <span className="font-body text-sm text-brand-ink-soft">
                      Assignee: <span className="font-medium text-brand-ink">{infoModalCustomer.assignee}</span>
                    </span>
                  )}
                </div>
              </div>
              <button 
                onClick={() => setInfoModalCustomer(null)}
                className="rounded-full p-2 text-brand-ink-soft hover:bg-brand-surface hover:text-brand-ink transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6">
              
              <div className="mb-6">
                <h4 className="mb-3 font-heading text-sm uppercase tracking-wider text-brand-ink-soft">Application Highlights</h4>
                <ul className="flex flex-col gap-2">
                  {infoModalCustomer.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2 font-body text-sm text-brand-ink">
                      <CheckCircle2 className="h-4 w-4 text-brand-sage" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-brand-ink-soft" />
                  <h4 className="font-heading text-sm uppercase tracking-wider text-brand-ink-soft">Call Transcript & Notes</h4>
                </div>
                <div className="rounded-brand-md border border-brand-line bg-brand-surface/50 p-4 font-mono text-sm leading-relaxed text-brand-ink">
                  {infoModalCustomer.transcript ? (
                    infoModalCustomer.transcript.split('\n').map((line, i) => (
                      <p key={i} className={`mb-2 ${line.startsWith('Agent:') ? 'text-brand-sage-dark font-medium' : ''}`}>
                        {line}
                      </p>
                    ))
                  ) : (
                    <span className="italic text-brand-ink-faint">No transcript available for this application.</span>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-3.5">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              Schedule Appointments
            </h2>
            <p className="font-body text-sm text-brand-ink-soft">
              Drag to schedule, or right-click to view details, reject, or reassign applications.
            </p>
          </div>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6">
          
          {/* LEFT PANEL: The Calendar Grid */}
          <div className="flex flex-1 flex-col rounded-brand-md border border-brand-line bg-brand-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-brand-line p-4 bg-brand-surface/30">
              <h3 className="font-heading text-xl text-brand-ink">June 2026</h3>
              <div className="flex items-center gap-2">
                <button className="rounded bg-brand-white p-1.5 border border-brand-line text-brand-ink-soft hover:bg-brand-surface transition-colors">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button className="rounded bg-brand-white p-1.5 border border-brand-line text-brand-ink-soft hover:bg-brand-surface transition-colors">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 border-b border-brand-line bg-brand-white">
              {WEEKDAYS.map((day) => (
                <div key={day} className="py-2 text-center font-heading text-xs uppercase text-brand-ink-soft">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid flex-1 grid-cols-7 bg-brand-line gap-[1px]">
              {calendarDays.map((day) => {
                const dayCustomers = getCustomersByStatus(day.dateString);
                
                return (
                  <Droppable key={day.dateString} droppableId={day.dateString}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`min-h-[120px] bg-brand-white p-2 flex flex-col transition-colors
                          ${!day.isCurrentMonth ? "bg-brand-surface/30 opacity-60" : ""}
                          ${snapshot.isDraggingOver ? "bg-brand-sage-soft/30 ring-inset ring-2 ring-brand-sage/40 z-10" : ""}
                        `}
                      >
                        <div className="flex justify-end mb-1">
                          <span className={`flex h-6 w-6 items-center justify-center rounded-full font-body text-xs
                            ${day.isToday 
                                ? "bg-brand-sage text-brand-white font-bold" 
                                : "text-brand-ink font-medium"
                            }
                          `}>
                            {day.dayNumber}
                          </span>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto">
                          {dayCustomers.map((customer, index) => (
                            <CustomerDraggable
                              key={customer.id}
                              customer={customer}
                              index={index}
                              isCalendarView={true}
                            />
                          ))}
                          {provided.placeholder}
                        </div>
                      </div>
                    )}
                  </Droppable>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANEL: Unscheduled Queue */}
          <div className="flex w-[340px] flex-col">
            <Droppable droppableId="queue">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`flex flex-1 flex-col rounded-brand-md border border-brand-line bg-brand-white p-4 shadow-sm transition-colors
                    ${snapshot.isDraggingOver ? "bg-brand-surface/80 ring-2 ring-brand-sage/20" : ""}
                  `}
                >
                  <div className="mb-4 flex items-center justify-between border-b border-brand-line pb-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-brand-ink-soft" />
                      <h3 className="font-heading text-lg text-brand-ink">
                        Unscheduled Queue
                      </h3>
                    </div>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-surface font-body text-xs font-bold text-brand-ink-soft">
                      {getCustomersByStatus("queue").length}
                    </span>
                  </div>

                  <div className="flex h-[600px] flex-col overflow-y-auto pr-1">
                    {getCustomersByStatus("queue").length === 0 && !snapshot.isDraggingOver ? (
                      <div className="flex h-full flex-col items-center justify-center py-10 text-center text-brand-ink-faint">
                        <CheckCircle2 className="mb-3 h-10 w-10 text-brand-sage-soft" />
                        <p className="font-body text-sm">
                          Inbox zero!<br />All applications scheduled.
                        </p>
                      </div>
                    ) : (
                      getCustomersByStatus("queue").map((customer, index) => (
                        <CustomerDraggable
                          key={customer.id}
                          customer={customer}
                          index={index}
                          isCalendarView={false}
                        />
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          </div>

        </div>
      </DragDropContext>
    </div>
  );
}