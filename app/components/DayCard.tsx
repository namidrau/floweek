"use client";
import React from 'react';
import { CheckCircle, Zap, Clock, Plus, X } from 'lucide-react';
import type { Day, Task } from './types';
import { getEnergyColor, getEnergyEmoji } from './utils';

interface Props {
  day: Day;
  tasks: Task[];
  toggleTask: (dayId: number, taskId: number) => void;
  deleteTask: (dayId: number, taskId: number) => void;
  onAddForDay: (dayId: number) => void;
}

export default function DayCard({ day, tasks = [], toggleTask, deleteTask, onAddForDay }: Props) {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 min-w-0">
      <div className="mb-3 sm:mb-4">
        <h3 className="text-xs sm:text-sm font-semibold text-[#2C3E50] mb-2 truncate">{day.fullName}</h3>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl sm:text-2xl">{getEnergyEmoji(day.energy)}</span>
          <span className="text-xs text-[#95A5B8]">{day.energy}/10</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${getEnergyColor(day.energy)} transition-all duration-500`}
            style={{ width: `${(day.energy / 10) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        {tasks.map(task => (
          <div
            key={task.id}
            className={`group p-2 sm:p-3 rounded-xl border-2 transition-all duration-300 cursor-pointer hover:shadow-sm ${
              task.done
                ? 'bg-emerald-50 border-emerald-200 opacity-60'
                : 'bg-white border-gray-100 hover:border-[#7BA7BC]'
            }`}
            onClick={() => toggleTask(day.id, task.id)}
          >
            <div className="flex items-start gap-2">
              <div className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                task.done ? 'bg-[#A8D5BA] border-[#A8D5BA]' : 'border-gray-300'
              }`}>
                {task.done && <CheckCircle className="w-3 h-3 text-white" strokeWidth={3} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs sm:text-sm font-medium break-words ${task.done ? 'line-through text-[#95A5B8]' : 'text-[#2C3E50]'}`}>
                  {task.name}
                </p>
                <div className="flex items-center gap-2 mt-1 text-xs text-[#95A5B8]">
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <Zap className="w-3 h-3 flex-shrink-0" />
                    {task.energy}/10
                  </span>
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <Clock className="w-3 h-3 flex-shrink-0" />
                    {task.duration} Min
                  </span>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(day.id, task.id);
                }}
                className="flex-shrink-0 text-[#95A5B8] hover:text-red-500 transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddForDay(day.id);
          }}
          className="w-full p-2 sm:p-3 rounded-xl border-2 border-dashed border-gray-200 text-[#95A5B8] hover:border-[#7BA7BC] hover:text-[#7BA7BC] hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Aufgabe hinzufügen</span>
          <span className="sm:hidden">Hinzufügen</span>
        </button>
      </div>
    </div>
  );
}