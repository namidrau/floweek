"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { Task, Day } from "./types";
import { getEnergyColor, getEnergyEmoji } from "./utils";
import TaskModal from "./TaskModal";

export default function MonthFlow() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 13));
  const [tasks, setTasks] = useState<Record<string, Task[]>>({});
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number>(13);
  const [newTask, setNewTask] = useState({
    name: "",
    energy: 5,
    duration: 30,
    time: "09:00",
    day: 1,
    category: "work",
    priority: "medium",
    notes: "",
  });

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthNames = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember",
  ];

  const dayNames = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

  // useMemo verhindert, dass mockDays bei jedem Render neu generiert wird
  const mockDays: Day[] = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, i) => ({
      id: i + 1,
      name: dayNames[(firstDayOfMonth + i) % 7],
      fullName: dayNames[(firstDayOfMonth + i) % 7],
      energy: Math.floor(Math.random() * 10) + 1,
    }));
  }, [currentDate.getFullYear(), currentDate.getMonth(), daysInMonth]);

  const previousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const getDayKey = (day: number) => {
    return `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`;
  };

  const toggleTask = (dayKey: string, taskId: number) => {
    setTasks((prev) => ({
      ...prev,
      [dayKey]: prev[dayKey].map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      ),
    }));
  };

  const deleteTask = (dayKey: string, taskId: number) => {
    setTasks((prev) => ({
      ...prev,
      [dayKey]: prev[dayKey].filter((task) => task.id !== taskId),
    }));
  };

  const addTask = () => {
    if (!newTask.name.trim()) return;

    const dayKey = getDayKey(newTask.day);
    const newId = Math.max(
      ...Object.values(tasks)
        .flat()
        .map((t) => t.id),
      0
    ) + 1;

    setTasks((prev) => ({
      ...prev,
      [dayKey]: [
        ...(prev[dayKey] || []),
        {
          id: newId,
          name: newTask.name,
          energy: newTask.energy,
          duration: newTask.duration,
          time: newTask.time,
          category: newTask.category,
          priority: newTask.priority,
          notes: newTask.notes,
          day: newTask.day.toString(),
          fixed: true,
          done: false,
        },
      ],
    }));

    setNewTask({
      name: "",
      energy: 5,
      duration: 30,
      time: "09:00",
      day: selectedDay,
      category: "work",
      priority: "medium",
      notes: "",
    });
    setShowTaskModal(false);
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <div className="min-h-screen bg-[#F8FAFB] font-sans">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-[#5A6C7D]" />
              </button>
              <h1 className="text-2xl font-semibold text-[#2C3E50]">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h1>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-[#5A6C7D]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-7 gap-3 mb-4">
          {dayNames.map((day) => (
            <div
              key={day}
              className="text-center font-semibold text-[#5A6C7D] py-2"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-3">
          {days.map((day, idx) => {
            const dayKey = day ? getDayKey(day) : "";
            const dayTasks = dayKey ? tasks[dayKey] || [] : [];
            const dayData = mockDays.find((d) => d.id === day);

            return (
              <div
                key={idx}
                className={`rounded-2xl p-4 min-h-48 transition-all duration-300 ${
                  day
                    ? "bg-white shadow-sm hover:shadow-md cursor-pointer"
                    : "bg-gray-50"
                }`}
                onClick={() => {
                  if (day) {
                    setSelectedDay(day);
                    setNewTask((prev) => ({ ...prev, day }));
                  }
                }}
              >
                {day && (
                  <>
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-[#2C3E50] mb-2">
                        {day}
                      </h3>
                      {dayData && (
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{getEnergyEmoji(dayData.energy)}</span>
                          <div className="flex-1">
                            <div className="flex justify-between text-xs text-[#95A5B8] mb-1">
                              <span>Energie</span>
                              <span>{dayData.energy}/10</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${getEnergyColor(
                                  dayData.energy
                                )} transition-all duration-500`}
                                style={{
                                  width: `${(dayData.energy / 10) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 mb-3 max-h-24 overflow-y-auto">
                      {dayTasks.map((task) => (
                        <div
                          key={task.id}
                          className={`p-2 rounded-lg text-xs border-2 transition-all ${
                            task.done
                              ? "bg-emerald-50 border-emerald-200 opacity-60"
                              : "bg-blue-50 border-blue-200"
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleTask(dayKey, task.id);
                          }}
                        >
                          <div className="flex items-start gap-2">
                            <input
                              type="checkbox"
                              checked={task.done}
                              onChange={(e) => {
                                e.stopPropagation();
                                toggleTask(dayKey, task.id);
                              }}
                              className="mt-0.5 cursor-pointer"
                            />
                            <div className="flex-1 min-w-0">
                              <p
                                className={`font-medium truncate ${
                                  task.done
                                    ? "line-through text-[#95A5B8]"
                                    : "text-[#2C3E50]"
                                }`}
                              >
                                {task.name}
                              </p>
                              <p className="text-[#95A5B8] text-xs">
                                ⚡ {task.energy}/10 • ⏱ {task.duration}m
                              </p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteTask(dayKey, task.id);
                              }}
                              className="text-[#95A5B8] hover:text-red-500 transition-colors flex-shrink-0"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDay(day);
                        setNewTask((prev) => ({ ...prev, day }));
                        setShowTaskModal(true);
                      }}
                      className="w-full p-2 rounded-lg border-2 border-dashed border-gray-200 text-[#95A5B8] hover:border-[#7BA7BC] hover:text-[#7BA7BC] hover:bg-blue-50 transition-all text-xs font-medium"
                    >
                      + Aufgabe
                    </button>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <button
        onClick={() => setShowTaskModal(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-[#7BA7BC] to-[#A8D5BA] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center z-50"
      >
        <Plus className="w-6 h-6" strokeWidth={2.5} />
      </button>

      <TaskModal
        showTaskModal={showTaskModal}
        setShowTaskModal={setShowTaskModal}
        newTask={newTask}
        setNewTask={setNewTask}
        addTask={addTask}
        days={mockDays}
        settings={{
          theme: "light",
          language: "de",
          energyScale: 10,
          defaultTaskDuration: 30,
          defaultTaskEnergy: 5,
        }}
        selectedDay={selectedDay}
      />
    </div>
  );
}