'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  BookOpen, 
  Target, 
  CheckCircle,
  Plus,
  Trash2,
  ArrowLeft,
  Save,
  Clock,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function StudyHelper() {
  const { isAuthenticated, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [studyPlan, setStudyPlan] = useState({
    title: '',
    subjects: '',
    goals: '',
    schedule: {},
    tasks: [],
    progress: 0,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = '/';
      return;
    }
  }, [isAuthenticated]);

  const addTask = () => {
    setStudyPlan(prev => ({
      ...prev,
      tasks: [...prev.tasks, { task: '', completed: false }]
    }));
  };

  const removeTask = (index) => {
    setStudyPlan(prev => ({
      ...prev,
      tasks: prev.tasks.filter((_, i) => i !== index)
    }));
  };

  const updateTask = (index, field, value) => {
    setStudyPlan(prev => ({
      ...prev,
      tasks: prev.tasks.map((task, i) => 
        i === index ? { ...task, [field]: value } : task
      )
    }));
  };

  const toggleTaskCompletion = (index) => {
    setStudyPlan(prev => {
      const newTasks = prev.tasks.map((task, i) => 
        i === index ? { ...task, completed: !task.completed } : task
      );
      const completedTasks = newTasks.filter(task => task.completed).length;
      const progress = newTasks.length > 0 ? Math.round((completedTasks / newTasks.length) * 100) : 0;
      
      return {
        ...prev,
        tasks: newTasks,
        progress
      };
    });
  };

  const generateSchedule = () => {
    const subjects = studyPlan.subjects.split(',').map(s => s.trim()).filter(s => s);
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    const schedule = {};
    days.forEach(day => {
      schedule[day] = subjects.map(subject => `Study ${subject}`);
    });

    setStudyPlan(prev => ({
      ...prev,
      schedule
    }));
    
    toast.success('Schedule generated successfully!');
  };

  const saveStudyPlan = async () => {
    if (!studyPlan.title.trim()) {
      toast.error('Please enter a study plan title');
      return;
    }

    if (!studyPlan.subjects.trim()) {
      toast.error('Please enter subjects to study');
      return;
    }

    setIsSaving(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/study-plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(studyPlan),
      });

      if (response.ok) {
        toast.success('Study plan saved successfully!');
        window.location.href = '/dashboard';
      } else {
        toast.error('Failed to save study plan');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save study plan');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <a href="/dashboard" className="mr-4 text-gray-600 hover:text-gray-900">
                <ArrowLeft className="w-6 h-6" />
              </a>
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Study Helper</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={saveStudyPlan}
                disabled={isSaving}
                className="btn-primary flex items-center"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Plan'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Basic Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Study Plan Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Study Plan Title
                  </label>
                  <input
                    type="text"
                    value={studyPlan.title}
                    onChange={(e) => setStudyPlan(prev => ({ ...prev, title: e.target.value }))}
                    className="input-field"
                    placeholder="e.g., JavaScript Mastery Plan"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subjects to Study
                  </label>
                  <input
                    type="text"
                    value={studyPlan.subjects}
                    onChange={(e) => setStudyPlan(prev => ({ ...prev, subjects: e.target.value }))}
                    className="input-field"
                    placeholder="e.g., JavaScript, React, Node.js, Database Design"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Separate multiple subjects with commas
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Learning Goals
                  </label>
                  <textarea
                    value={studyPlan.goals}
                    onChange={(e) => setStudyPlan(prev => ({ ...prev, goals: e.target.value }))}
                    className="input-field"
                    rows={4}
                    placeholder="Describe your learning objectives and what you want to achieve..."
                  />
                </div>
              </div>
            </motion.div>

            {/* Tasks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Study Tasks
                </h2>
                <button
                  onClick={addTask}
                  className="btn-primary flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Task
                </button>
              </div>

              <div className="space-y-3">
                {studyPlan.tasks.map((task, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleTaskCompletion(index)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        task.completed 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300 hover:border-green-500'
                      }`}
                    >
                      {task.completed && <CheckCircle className="w-3 h-3" />}
                    </button>
                    <input
                      type="text"
                      value={task.task}
                      onChange={(e) => updateTask(index, 'task', e.target.value)}
                      className={`flex-1 input-field ${
                        task.completed ? 'line-through text-gray-500' : ''
                      }`}
                      placeholder="Enter study task..."
                    />
                    <button
                      onClick={() => removeTask(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {studyPlan.tasks.length > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm text-gray-600">{studyPlan.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${studyPlan.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Schedule Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Weekly Schedule
                </h2>
                <button
                  onClick={generateSchedule}
                  className="btn-primary flex items-center"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Schedule
                </button>
              </div>

              {Object.keys(studyPlan.schedule).length > 0 ? (
                <div className="space-y-4">
                  {Object.entries(studyPlan.schedule).map(([day, activities]) => (
                    <div key={day} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{day}</h3>
                      <div className="space-y-1">
                        {activities.map((activity, index) => (
                          <div key={index} className="flex items-center text-sm text-gray-600">
                            <Clock className="w-4 h-4 mr-2 text-gray-400" />
                            {activity}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>Click "Generate Schedule" to create your weekly study plan</p>
                </div>
              )}
            </motion.div>

            {/* Study Tips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Study Tips</h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900">Set Clear Goals</h3>
                    <p className="text-sm text-gray-600">Define specific, measurable learning objectives for each study session.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900">Use Active Learning</h3>
                    <p className="text-sm text-gray-600">Engage with the material through practice, discussion, and application.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900">Take Regular Breaks</h3>
                    <p className="text-sm text-gray-600">Follow the 25-5 rule: 25 minutes of focused study, 5 minutes of break.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900">Review Regularly</h3>
                    <p className="text-sm text-gray-600">Spaced repetition helps consolidate learning and improve retention.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Progress Tracking */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Progress Overview</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Overall Progress</span>
                  <span className="text-2xl font-bold text-primary-600">{studyPlan.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-primary-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${studyPlan.progress}%` }}
                  ></div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {studyPlan.tasks.filter(task => task.completed).length}
                    </div>
                    <div className="text-sm text-gray-600">Completed</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {studyPlan.tasks.filter(task => !task.completed).length}
                    </div>
                    <div className="text-sm text-gray-600">Remaining</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

