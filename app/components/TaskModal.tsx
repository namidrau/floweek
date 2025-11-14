"use client";
import React from 'react';
import { Clock, Plus, X } from 'lucide-react';
import type { Day, NewTask } from './types';

interface Props {
  showTaskModal: boolean;
  setShowTaskModal: (v: boolean) => void;
  newTask: NewTask;
  setNewTask: (t: NewTask) => void;
  addTask: () => void;
  days: Day[];
  settings: any;
  selectedDay: number;
}

export default function TaskModal({ showTaskModal, setShowTaskModal, newTask, setNewTask, addTask, days, settings, selectedDay }: Props) {
  if (!showTaskModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100 my-4 sm:my-8">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-semibold text-[#2C3E50]">Neue Aufgabe</h3>
            <button
              onClick={() => setShowTaskModal(false)}
              className="w-8 h-8 rounded-full hover:bg-gray-100 active:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-[#95A5B8]" />
            </button>
          </div>

          <div className="space-y-4 sm:space-y-5 max-h-[60vh] overflow-y-auto pr-1 sm:pr-2">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Aufgabenname *</label>
              <input
                type="text"
                value={newTask.name}
                onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                placeholder="z.B. Hausarbeit schreiben"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#7BA7BC] focus:outline-none transition-colors text-[#2C3E50]"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Tag</label>
              <select
                value={newTask.day}
                onChange={(e) => setNewTask({ ...newTask, day: parseInt(e.target.value) })}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#7BA7BC] focus:outline-none transition-colors text-[#2C3E50] bg-white"
              >
                {days.map(day => (
                  <option key={day.id} value={day.id}>
                    {day.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Kategorie</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { value: 'work', label: 'Arbeit', icon: '💼' },
                  { value: 'study', label: 'Studium', icon: '📚' },
                  { value: 'personal', label: 'Privat', icon: '🏡' },
                  { value: 'health', label: 'Gesundheit', icon: '💚' },
                  { value: 'social', label: 'Sozial', icon: '👥' },
                  { value: 'hobby', label: 'Hobby', icon: '🎨' }
                ].map(cat => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setNewTask({ ...newTask, category: cat.value })}
                    className={`px-2 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 ${
                      newTask.category === cat.value
                        ? 'bg-[#7BA7BC] text-white shadow-md'
                        : 'bg-gray-100 text-[#5A6C7D] hover:bg-gray-200'
                    }`}
                  >
                    <span className="mr-1">{cat.icon}</span>
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Priorität</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'low', label: 'Niedrig', color: 'bg-blue-100 text-blue-700' },
                  { value: 'medium', label: 'Mittel', color: 'bg-yellow-100 text-yellow-700' },
                  { value: 'high', label: 'Hoch', color: 'bg-red-100 text-red-700' }
                ].map(prio => (
                  <button
                    key={prio.value}
                    type="button"
                    onClick={() => setNewTask({ ...newTask, priority: prio.value })}
                    className={`px-2 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 ${
                      newTask.priority === prio.value
                        ? `${prio.color} ring-2 ring-offset-2 ring-current`
                        : 'bg-gray-100 text-[#5A6C7D] hover:bg-gray-200'
                    }`}
                  >
                    {prio.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Energiebedarf: {newTask.energy}/10</label>
              <input
                type="range"
                min="1"
                max="10"
                value={newTask.energy}
                onChange={(e) => setNewTask({ ...newTask, energy: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #7BA7BC 0%, #7BA7BC ${(newTask.energy / 10) * 100}%, #e5e7eb ${(newTask.energy / 10) * 100}%, #e5e7eb 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-[#95A5B8] mt-1">
                <span>Wenig</span>
                <span>Viel</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
                  Dauer (Min)
                </label>
                <input
                  type="number"
                  min="5"
                  step="5"
                  value={newTask.duration}
                  onChange={(e) => setNewTask({ ...newTask, duration: parseInt(e.target.value) || 30 })}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#7BA7BC] focus:outline-none transition-colors text-[#2C3E50]"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Uhrzeit</label>
                <input
                  type="time"
                  value={newTask.time}
                  onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#7BA7BC] focus:outline-none transition-colors text-[#2C3E50]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-[#5A6C7D] mb-2">Notizen (optional)</label>
              <textarea
                value={newTask.notes}
                onChange={(e) => setNewTask({ ...newTask, notes: e.target.value })}
                placeholder="Zusätzliche Details..."
                rows={3}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#7BA7BC] focus:outline-none transition-colors text-[#2C3E50] resize-none"
              />
            </div>
          </div>

          <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6 pt-4 border-t border-gray-100">
            <button
              onClick={() => setShowTaskModal(false)}
              className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 text-[#5A6C7D] font-medium hover:bg-gray-50 active:bg-gray-100 transition-all duration-300"
            >
              Abbrechen
            </button>
            <button
              onClick={addTask}
              disabled={!newTask.name.trim()}
              className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl bg-gradient-to-r from-[#7BA7BC] to-[#A8D5BA] text-white font-semibold hover:shadow-lg active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Erstellen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}