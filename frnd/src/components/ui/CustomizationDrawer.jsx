import React, { useState } from 'react';
import { X, Save, RotateCcw, Sparkles } from 'lucide-react';

export default function CustomizationDrawer({ isOpen, onClose, data, onSave, onReset }) {
  const [formData, setFormData] = useState({ ...data });

  if (!isOpen) return null;

  const handleChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleFirstMeetingChange = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      firstMeeting: { ...prev.firstMeeting, [field]: val }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end">
      <div className="w-full max-w-md h-full bg-slate-950 border-l border-white/15 p-6 overflow-y-auto space-y-6 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif-title text-xl text-gradient-gold">Personalize Story</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Her Name */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400">Her Name</label>
            <input
              type="text"
              value={formData.herName}
              onChange={(e) => handleChange('herName', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-slate-100 text-sm"
            />
          </div>

          {/* Nickname */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400">Nickname</label>
            <input
              type="text"
              value={formData.nickname}
              onChange={(e) => handleChange('nickname', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-slate-100 text-sm"
            />
          </div>

          {/* Your Name */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400">Your Signature / Name</label>
            <input
              type="text"
              value={formData.authorName}
              onChange={(e) => handleChange('authorName', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-slate-100 text-sm"
            />
          </div>

          {/* First Meeting Date */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400">First Meeting Date</label>
            <input
              type="text"
              value={formData.firstMeeting.date}
              onChange={(e) => handleFirstMeetingChange('date', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-slate-100 text-sm"
            />
          </div>

          {/* First Meeting Place */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400">First Meeting Location</label>
            <input
              type="text"
              value={formData.firstMeeting.place}
              onChange={(e) => handleFirstMeetingChange('place', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-slate-100 text-sm"
            />
          </div>

          {/* Personal Letter */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400">Personal Letter Content</label>
            <textarea
              rows={6}
              value={formData.letterContent}
              onChange={(e) => handleChange('letterContent', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-slate-100 text-sm leading-relaxed"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 flex gap-3">
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg hover:scale-102 transition-transform"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>

            <button
              type="button"
              onClick={onReset}
              className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-sm flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
