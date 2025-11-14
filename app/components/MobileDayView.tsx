"use client";
import React from 'react';
import { Sparkles, Zap, Clock, CheckCircle, X, Plus } from 'lucide-react';
import type { Day, Task } from './types';
import { getEnergyColor, getEnergyEmoji } from './utils';

interface Props {
  selectedDay: number;
  days: Day[];
  tasks: Record<number, Task[]>;
  toggleTask: (dayId: number, taskId: number) => void;
  deleteTask: (dayId: number, taskId: number) => void;
  setShowTaskModal: (v: boolean) => void;
  setSelectedDay: (id: number) => void;
}

export default function MobileDayView({ selectedDay, days, tasks = {}, toggleTask, deleteTask, setShowTaskModal, setSelectedDay }: Props) {
  const day = days.find(d => d.id === selectedDay);

  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm mx-3 sm:mx-0">
      <div className="mb-3 sm:mb-4">
        <h2 className="text-lg sm:text-xl font-semibold text-[#2C3E50] mb-3">{day?.fullName}</h2>
        <div className="flex items-center gap-2 sm:gap-3 mb-3">
          <span className="text-2xl sm:text-3xl">{getEnergyEmoji(day?.energy || 5)}</span>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-[#95A5B8] mb-1">
              <span>Tagesenergie</span>
              <span>{day?.energy}/10</span>
            </div>
            <div className="h-2 sm:h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${getEnergyColor(day?.energy || 5)} transition-all duration-500`}
                style={{ width: `${((day?.energy || 5) / 10) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
        {(tasks[selectedDay]?.length ?? 0) === 0 ? (
          <div className="text-center py-6 sm:py-8 text-[#95A5B8]">
            <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 opacity-50" />
            <p className="text-xs sm:text-sm">Noch keine Aufgaben für heute</p>
          </div>
        ) : (
          tasks[selectedDay]?.map(task => (
            <div
              key={task.id}
              className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 active:scale-95 ${
                task.done
                  ? 'bg-emerald-50 border-emerald-200 opacity-60'
                  : 'bg-white border-gray-100'
              }`}
              onClick={() => toggleTask(selectedDay, task.id)}
            >
              <div className="flex items-start gap-2 sm:gap-3">
                <div className={`mt-0.5 sm:mt-1 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  task.done ? 'bg-[#A8D5BA] border-[#A8D5BA]' : 'border-gray-300'
                }`}>
                  {task.done && <CheckCircle className="w-4 h-4 text-white" strokeWidth={3} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm sm:text-base font-medium break-words ${task.done ? 'line-through text-[#95A5B8]' : 'text-[#2C3E50]'}`}>
                    {task.name}
                  </p>
                  <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-2 text-xs sm:text-sm text-[#95A5B8]">
                    <span className="flex items-center gap-1 whitespace-nowrap">
                      <Zap className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      {task.energy}/10
                    </span>
                    <span className="flex items-center gap-1 whitespace-nowrap">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      {task.duration} Min
                    </span>
                    <span className="whitespace-nowrap">{task.time}</span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteTask(selectedDay, task.id);
                  }}
                  className="flex-shrink-0 text-[#95A5B8] hover:text-red-500 active:text-red-600 transition-colors p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => setShowTaskModal(true)}
        className="w-full mt-3 sm:mt-4 p-2.5 sm:p-3 rounded-xl border-2 border-dashed border-gray-200 text-[#95A5B8] hover:border-[#7BA7BC] hover:text-[#7BA7BC] hover:bg-blue-50 active:bg-blue-100 transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium"
      >
        <Plus className="w-4 h-4" />
        Aufgabe hinzufügen
      </button>
    </div>
  );
}