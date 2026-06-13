import React, { useState, useEffect } from 'react';
import { Plus, Calendar, BookOpen, Tag, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Modal } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AssessmentsPage: React.FC = () => {
  const [assessments, setAssessments] = useState<any[]>([]);
  const [classSubjects, setClassSubjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    classSubjectId: '',
    title: '',
    type: 'quiz',
    maxScore: '100',
    weight: '100',
    dueDate: '',
    description: ''
  });

  const fetchAssessments = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/assessments');
      setAssessments(res.data.data);
    } catch (error) {
      toast.error('Failed to load assessments');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssessments();
    const fetchClassSubjects = async () => {
      try {
        const res = await api.get('/academics/class-subjects'); // Need to check if this exists
        setClassSubjects(res.data.data);
      } catch (error) {}
    };
    fetchClassSubjects();
  }, []);

  const handleCreate = async () => {
    if (!formData.classSubjectId || !formData.title) return toast.error('Please fill required fields');
    setIsSubmitting(true);
    try {
      await api.post('/assessments', formData);
      toast.success('Assessment created!');
      setShowCreateModal(false);
      fetchAssessments();
    } catch (error) {
      toast.error('Failed to create assessment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Assessments</h1>
          <p className="text-surface-500 mt-1">Manage quizzes, assignments, and exams</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateModal(true)}>New Assessment</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : assessments.length === 0 ? (
          <div className="col-span-full text-center py-12 text-surface-500">No assessments created yet.</div>
        ) : assessments.map((assessment) => (
          <Card key={assessment.id} className="group hover:border-primary-200 transition-all">
            <div className="flex items-start justify-between mb-4">
              <Badge variant={assessment.type === 'exam' ? 'danger' : assessment.type === 'quiz' ? 'primary' : 'warning'}>
                {assessment.type.toUpperCase()}
              </Badge>
              <div className="text-right">
                <p className="text-xs font-bold text-surface-400 uppercase tracking-widest">Weight</p>
                <p className="text-sm font-bold text-surface-700">{assessment.weight}%</p>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-surface-900 group-hover:text-primary-600 transition-colors">{assessment.title}</h3>
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2 text-sm text-surface-500">
                <BookOpen className="w-4 h-4" />
                <span>{assessment.classSubject.class.name} — {assessment.classSubject.subject.name}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-500">
                <Calendar className="w-4 h-4" />
                <span>Due: {assessment.dueDate ? new Date(assessment.dueDate).toLocaleDateString() : 'N/A'}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-surface-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-surface-400" />
                <span className="text-xs font-medium text-surface-600">Max Score: {assessment.maxScore}</span>
              </div>
              <button className="flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700">
                VIEW GRADES <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Assessment" size="lg">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Subject & Class</label>
            <select 
              value={formData.classSubjectId} 
              onChange={(e) => setFormData({...formData, classSubjectId: e.target.value})}
              className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            >
              <option value="">Select subject</option>
              {classSubjects.map((cs) => (
                <option key={cs.id} value={cs.id}>{cs.class.name} - {cs.subject.name}</option>
              ))}
            </select>
          </div>
          
          <Input label="Title" placeholder="e.g. Mid-Term Quiz 1" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">Type</label>
              <select 
                value={formData.type} 
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              >
                <option value="quiz">Quiz</option>
                <option value="assignment">Assignment</option>
                <option value="exam">Exam</option>
              </select>
            </div>
            <Input label="Max Score" type="number" value={formData.maxScore} onChange={(e) => setFormData({...formData, maxScore: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Weight (%)" type="number" value={formData.weight} onChange={(e) => setFormData({...formData, weight: e.target.value})} />
            <Input label="Due Date" type="date" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Description</label>
            <textarea 
              value={formData.description} 
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Instructions for students..." 
              rows={3} 
              className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button variant="ghost" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create Assessment'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AssessmentsPage;
