
import React, { useState } from 'react';
import { Subject } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface SettingsProps {
  subjects: Subject[];
  onSave: (newSubjects: Subject[]) => void;
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ subjects, onSave, onClose }) => {
  const [localSubjects, setLocalSubjects] = useState<Subject[]>(subjects);
  const [newSubjectName, setNewSubjectName] = useState('');

  const handleSubjectNameChange = (id: string, newName: string) => {
    setLocalSubjects(
      localSubjects.map(s => (s.id === id ? { ...s, name: newName } : s))
    );
  };

  const handleAddSubject = () => {
    if (newSubjectName.trim() && localSubjects.length < 10) {
      const newSubject: Subject = {
        id: new Date().getTime().toString(),
        name: newSubjectName.trim(),
      };
      setLocalSubjects([...localSubjects, newSubject]);
      setNewSubjectName('');
    }
  };
  
  const handleRemoveSubject = (id: string) => {
    if (localSubjects.length > 5) {
      setLocalSubjects(localSubjects.filter(s => s.id !== id));
    }
  };

  return (
     <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg transform transition-all duration-300 ease-out">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-bold text-cyan-400">Settings</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
            <CloseIcon />
          </button>
        </div>
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          <p className="text-gray-400 text-sm">Manage your subjects (min 5, max 10).</p>
          {localSubjects.map(subject => (
            <div key={subject.id} className="flex items-center space-x-2">
              <input
                type="text"
                value={subject.name}
                onChange={(e) => handleSubjectNameChange(subject.id, e.target.value)}
                className="flex-grow bg-gray-700 border border-gray-600 text-white rounded-md px-3 py-2 focus:ring-cyan-500 focus:border-cyan-500"
              />
              <button
                onClick={() => handleRemoveSubject(subject.id)}
                disabled={localSubjects.length <= 5}
                className="p-2 rounded-md bg-red-800 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
           <div className="flex items-center space-x-2 pt-4">
            <input
              type="text"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              placeholder="New subject name"
              className="flex-grow bg-gray-700 border border-gray-600 text-white rounded-md px-3 py-2 focus:ring-cyan-500 focus:border-cyan-500"
              disabled={localSubjects.length >= 10}
            />
            <button
              onClick={handleAddSubject}
              disabled={localSubjects.length >= 10 || !newSubjectName.trim()}
              className="p-2 rounded-md bg-green-800 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
            >
              <PlusIcon />
            </button>
          </div>
        </div>
        <div className="p-6 bg-gray-800/50 rounded-b-2xl flex justify-end space-x-4">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(localSubjects)}
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-colors"
            >
              Save
            </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
