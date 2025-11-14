"use client";
import React, { useState, useEffect } from 'react';
import { Calendar, Plus } from 'lucide-react';
import type { Day, Task, NewTask, WeekData, Motivation } from './types';
import { getEnergyColor, getEnergyEmoji } from './utils';
import DayCard from './DayCard';
import MobileDayView from './MobileDayView';
import TaskModal from './TaskModal';

const WeekFlow = () => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showTaskModal, setShowTaskModal] = useState<boolean>(false);
  const [days, setDays] = useState<Day[]>([]);
  const [tasks, setTasks] = useState<Record<number, Task[]>>({});
  const [settings, setSettings] = useState<WeekData['settings'] | null>(null);
  const [newTask, setNewTask] = useState<NewTask>({
    name: '',
    energy: 5,
    duration: 30,
    time: '09:00',
    day: 1,
    category: 'work',
    priority: 'medium',
    notes: ''
  });
  const [motivationIndex, setMotivationIndex] = useState<number>(0);

  // Load data from JSON (robust to missing `settings` in the JSON)
  useEffect(() => {
    const loadWeekData = async () => {
      try {
        const response = await fetch('/data/week.json');
        const data: WeekData = await response.json();

        // Provide sane defaults when `settings` is missing from the JSON
        const defaultSettings = {
          theme: 'light',
          language: 'de',
          energyScale: 10,
          defaultTaskDuration: 30,
          defaultTaskEnergy: 5
        } as WeekData['settings'];

        const settingsFromJson = (data && (data as any).settings) ? (data as any).settings : defaultSettings;

        setDays(data.week?.days || []);
        setSettings(settingsFromJson);

        // Initialize default energy/duration for newTask using resolved settings
        setNewTask(prev => ({
          ...prev,
          energy: settingsFromJson.defaultTaskEnergy,
          duration: settingsFromJson.defaultTaskDuration
        }));

        const tasksByDay: Record<number, Task[]> = {};
        (data.week?.days || []).forEach(day => {
          tasksByDay[day.id] = [];
        });

        (data.week?.tasks || []).forEach(task => {
          const dayObj = (data.week?.days || []).find(d => d.name === task.day);
          if (dayObj) {
            tasksByDay[dayObj.id].push({ ...task, done: false });
          }
        });

        setTasks(tasksByDay);
      } catch (error) {
        console.error('Failed to load week data:', error);
      }
    };

    loadWeekData();
  }, []);

  const motivations: Motivation[] = [
    { text: 'Du schaffst einen Schritt nach dem anderen', icon: '🌱', color: 'bg-emerald-50' },
    { text: '3 Aufgaben diese Woche erledigt ✓', icon: '🎯', color: 'bg-blue-50' },
    { text: 'Pausen sind auch Produktivität', icon: '💙', color: 'bg-purple-50' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMotivationIndex((prev) => (prev + 1) % motivations.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showTaskModal) {
      setNewTask(prev => ({ ...prev, day: selectedDay }));
    }
  }, [showTaskModal, selectedDay]);

  const toggleTask = (dayId: number, taskId: number): void => {
    setTasks(prev => ({
      ...prev,
      [dayId]: prev[dayId].map(task =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    }));
  };

  const deleteTask = (dayId: number, taskId: number): void => {
    setTasks(prev => ({
      ...prev,
      [dayId]: prev[dayId].filter(task => task.id !== taskId)
    }));
  };

  const addTask = (): void => {
    if (!newTask.name.trim()) return;

    const newId = Math.max(...Object.values(tasks).flat().map(t => t.id), 0) + 1;
    const taskDay = newTask.day;
    const dayName = days.find(d => d.id === taskDay)?.name || 'Mo';

    setTasks(prev => ({
      ...prev,
      [taskDay]: [...(prev[taskDay] || []), {
        id: newId,
        name: newTask.name,
        energy: newTask.energy,
        duration: newTask.duration,
        time: newTask.time,
        category: newTask.category,
        priority: newTask.priority,
        notes: newTask.notes,
        day: dayName,
        fixed: true,
        done: false
      }]
    }));

    setNewTask({
      name: '',
      energy: settings?.defaultTaskEnergy || 5,
      duration: settings?.defaultTaskDuration || 30,
      time: '09:00',
      day: selectedDay,
      category: 'work',
      priority: 'medium',
      notes: ''
    });
    setShowTaskModal(false);
  };

  if (days.length === 0) {
    return <div className="min-h-screen bg-[#F8FAFB] flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFB] font-sans">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#7BA7BC] to-[#A8D5BA] rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-semibold text-[#2C3E50]">WeekFlow</h1>
            </div>

            <div className="hidden md:block">
              <div className={`${motivations[motivationIndex].color} px-6 py-3 rounded-2xl transition-all duration-500`}>
                <p className="text-sm text-[#5A6C7D] flex items-center gap-2">
                  <span className="text-lg">{motivations[motivationIndex].icon}</span>
                  {motivations[motivationIndex].text}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="md:hidden px-4 pt-4">
        <div className={`${motivations[motivationIndex].color} px-4 py-3 rounded-2xl transition-all duration-500`}>
          <p className="text-sm text-[#5A6C7D] flex items-center gap-2">
            <span className="text-lg">{motivations[motivationIndex].icon}</span>
            {motivations[motivationIndex].text}
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="md:hidden mb-6 overflow-x-auto pb-2 -mx-4 px-4">
          <div className="flex gap-2 min-w-max">
            {days.map(day => (
              <button
                key={day.id}
                onClick={() => setSelectedDay(day.id)}
                className={`flex-shrink-0 px-4 py-3 rounded-xl transition-all duration-300 ${
                  selectedDay === day.id
                    ? 'bg-[#7BA7BC] text-white shadow-lg'
                    : 'bg-white text-[#5A6C7D] hover:bg-gray-50'
                }`}
              >
                <div className="text-xs font-medium">{day.name}</div>
                <div className="text-lg mt-1">{getEnergyEmoji(day.energy)}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-7 gap-4">
          {days.map(day => (
            <DayCard
              key={day.id}
              day={day}
              tasks={tasks[day.id] || []}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              onAddForDay={(id) => {
                setSelectedDay(id);
                setShowTaskModal(true);
              }}
            />
          ))}
        </div>

        <div className="md:hidden">
          <MobileDayView
            selectedDay={selectedDay}
            days={days}
            tasks={tasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            setShowTaskModal={setShowTaskModal}
            setSelectedDay={setSelectedDay}
          />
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
        days={days}
        settings={settings}
        selectedDay={selectedDay}
      />
    </div>
  );
};

export default WeekFlow;
