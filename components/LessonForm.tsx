import React, { useState } from 'react';
import { LessonFormData, ResourceFile } from '../types';
import { Icon } from './Icon';

interface LessonFormProps {
  formData: LessonFormData;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  isLoading: boolean;
  resourceFile: ResourceFile | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: () => void;
}

const FormLabel: React.FC<{ htmlFor: string; children: React.ReactNode }> = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700 mb-1.5">
    {children}
  </label>
);

const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input
    {...props}
    className={`block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition ${className || ''}`}
  />
);

const FormTextarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => (
  <textarea
    {...props}
    rows={4}
    className={`block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition ${className || ''}`}
  />
);

const FormSelect: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ className, ...props }) => (
  <select
    {...props}
    className={`block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 sm:text-sm transition ${className || ''}`}
  >
    {props.children}
  </select>
);


export const LessonForm: React.FC<LessonFormProps> = ({ formData, onFormChange, onSubmit, isLoading, resourceFile, onFileChange, onRemoveFile }) => {
  const [errors, setErrors] = useState<Partial<Record<keyof LessonFormData, string>>>({});
  
  const validateField = (name: keyof LessonFormData, value: string): string => {
    switch (name) {
      case 'teacherName':
        return value.trim() ? '' : "Teacher's name is required.";
      case 'subject':
        return value.trim() ? '' : "Subject is required.";
      case 'topic':
        return value.trim() ? '' : "Topic is required.";
      case 'duration':
        if (!value.trim()) return "Duration is required.";
        const durationNum = Number(value);
        return (isNaN(durationNum) || durationNum < 10) ? "Duration must be at least 10 minutes." : '';
      case 'competencies':
        return value.trim() ? '' : "Specific competencies are required.";
      case 'standards':
        return value.trim() ? '' : "Expected learning standards are required.";
      case 'activities':
        return value.trim() ? '' : "Core learner activities are required.";
      case 'teachingStrategies':
        return value.trim() ? '' : "Teaching methods are required.";
      case 'resources':
        return value.trim() ? '' : "Teaching resources are required.";
      default:
        return '';
    }
  };

  const validateForm = (data: LessonFormData): Partial<Record<keyof LessonFormData, string>> => {
    const newErrors: Partial<Record<keyof LessonFormData, string>> = {};
    const fieldsToValidate: (keyof LessonFormData)[] = [
      'teacherName', 'subject', 'topic', 'duration', 'competencies',
      'standards', 'activities', 'teachingStrategies', 'resources'
    ];
    
    fieldsToValidate.forEach(field => {
      const error = validateField(field, data[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    return newErrors;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as { name: keyof LessonFormData; value: string };
    const error = validateField(name, value);
    setErrors(prev => {
      const newErrors = { ...prev };
      if (error) {
        newErrors[name] = error;
      } else {
        delete newErrors[name];
      }
      return newErrors;
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    onSubmit();
  };

  const errorClass = 'border-red-500 focus:ring-red-500 focus:border-red-500';

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 h-full">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center">
            <Icon name="form" className="w-6 h-6 mr-3 text-green-600"/>
            Lesson Details
        </h2>
        
        <div>
          <FormLabel htmlFor="teacherName">Name of Teacher</FormLabel>
          <FormInput
            type="text"
            name="teacherName"
            id="teacherName"
            value={formData.teacherName}
            onChange={onFormChange}
            onBlur={handleBlur}
            placeholder="e.g., Mr. Banda"
            required
            className={errors.teacherName ? errorClass : ''}
          />
          {errors.teacherName && <p className="text-red-600 text-xs mt-1">{errors.teacherName}</p>}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <FormLabel htmlFor="subject">Subject</FormLabel>
                <FormInput
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={onFormChange}
                  onBlur={handleBlur}
                  placeholder="e.g., Biology"
                  required
                  className={errors.subject ? errorClass : ''}
                />
                {errors.subject && <p className="text-red-600 text-xs mt-1">{errors.subject}</p>}
            </div>
            <div>
                <FormLabel htmlFor="topic">Topic</FormLabel>
                <FormInput
                  type="text"
                  name="topic"
                  id="topic"
                  value={formData.topic}
                  onChange={onFormChange}
                  onBlur={handleBlur}
                  placeholder="e.g., Photosynthesis"
                  required
                  className={errors.topic ? errorClass : ''}
                />
                {errors.topic && <p className="text-red-600 text-xs mt-1">{errors.topic}</p>}
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <FormLabel htmlFor="grade">Grade</FormLabel>
            <FormSelect name="grade" id="grade" value={formData.grade} onChange={onFormChange}>
              <option>Form 1</option>
              <option>Form 2</option>
              <option>Form 3</option>
              <option>Form 4</option>
              <option>Form 5</option>
              <option>Form 6</option>
            </FormSelect>
          </div>
          <div>
            <FormLabel htmlFor="duration">Lesson Duration (minutes)</FormLabel>
            <FormInput
              type="number"
              name="duration"
              id="duration"
              value={formData.duration}
              onChange={onFormChange}
              onBlur={handleBlur}
              required
              min="10"
              className={errors.duration ? errorClass : ''}
            />
            {errors.duration && <p className="text-red-600 text-xs mt-1">{errors.duration}</p>}
          </div>
        </div>

        <div>
          <FormLabel htmlFor="competencies">Specific Competencies</FormLabel>
          <FormTextarea
            name="competencies"
            id="competencies"
            value={formData.competencies}
            onChange={onFormChange}
            onBlur={handleBlur}
            placeholder="e.g., Learners should be able to identify..."
            required
            className={errors.competencies ? errorClass : ''}
          />
          {errors.competencies && <p className="text-red-600 text-xs mt-1">{errors.competencies}</p>}
        </div>

        <div>
          <FormLabel htmlFor="activities">Core Learner Activities</FormLabel>
          <FormTextarea
            name="activities"
            id="activities"
            value={formData.activities}
            onChange={onFormChange}
            onBlur={handleBlur}
            placeholder="e.g., Nature walk, group discussion, drawing..."
            required
            className={errors.activities ? errorClass : ''}
          />
          {errors.activities && <p className="text-red-600 text-xs mt-1">{errors.activities}</p>}
        </div>

        <div>
          <FormLabel htmlFor="teachingStrategies">Methods</FormLabel>
          <FormTextarea
            name="teachingStrategies"
            id="teachingStrategies"
            value={formData.teachingStrategies}
            onChange={onFormChange}
            onBlur={handleBlur}
            placeholder="e.g., Lecture, Demonstration, Group Work..."
            required
            className={errors.teachingStrategies ? errorClass : ''}
          />
          {errors.teachingStrategies && <p className="text-red-600 text-xs mt-1">{errors.teachingStrategies}</p>}
        </div>

        <div>
          <FormLabel htmlFor="standards">Expected Learning Standards</FormLabel>
          <FormTextarea
            name="standards"
            id="standards"
            value={formData.standards}
            onChange={onFormChange}
            onBlur={handleBlur}
            placeholder="e.g., By the end of the lesson, the learner should be able to..."
            required
            className={errors.standards ? errorClass : ''}
          />
          {errors.standards && <p className="text-red-600 text-xs mt-1">{errors.standards}</p>}
        </div>
        
        <div>
          <FormLabel htmlFor="resources">Teaching & Learning Resources</FormLabel>
          <FormTextarea
            name="resources"
            id="resources"
            value={formData.resources}
            onChange={onFormChange}
            onBlur={handleBlur}
            placeholder="e.g., Textbooks, charts, real objects, video links..."
            required
            className={errors.resources ? errorClass : ''}
          />
          {errors.resources && <p className="text-red-600 text-xs mt-1">{errors.resources}</p>}
        </div>

        <div>
          <FormLabel htmlFor="resourceUpload">Upload Resources (Optional)</FormLabel>
          {resourceFile ? (
            <div className="flex items-center justify-between p-2 pl-3 bg-slate-100 rounded-md border border-slate-200">
              <div className="flex items-center space-x-2 truncate">
                <Icon name="attachment" className="w-5 h-5 text-slate-500 flex-shrink-0" />
                <span className="text-sm text-slate-700 truncate">{resourceFile.name}</span>
              </div>
              <button type="button" onClick={onRemoveFile} className="p-1.5 rounded-full hover:bg-slate-200 transition-colors">
                <Icon name="close" className="w-4 h-4 text-slate-600 hover:text-slate-800" />
              </button>
            </div>
          ) : (
            <>
              <input
                type="file"
                id="resourceUpload"
                onChange={onFileChange}
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200 transition-colors cursor-pointer border border-slate-300 rounded-md"
                accept="image/*,application/pdf,.doc,.docx"
              />
              <p className="mt-1.5 text-xs text-slate-500">Supports images, PDF, and Word documents.</p>
            </>
          )}
        </div>

        <div>
          <FormLabel htmlFor="tone">Output Tone</FormLabel>
          <FormSelect name="tone" id="tone" value={formData.tone} onChange={onFormChange}>
            <option>Formal</option>
            <option>Creative</option>
            <option>Technical</option>
          </FormSelect>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all transform hover:scale-105"
          >
            {isLoading ? (
                <>
                  <Icon name="spinner" className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Generating...
                </>
            ) : (
                <>
                  <Icon name="generate" className="w-5 h-5 mr-2"/>
                  Generate Lesson Progression Plan
                </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
