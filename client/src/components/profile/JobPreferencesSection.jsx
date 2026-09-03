import React, { useState } from 'react';
import { MapPin, Globe, DollarSign, Check, Plus, X, Navigation } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

export const COMMON_LOCATIONS = [
  'Bangalore',
  'Chennai',
  'Coimbatore',
  'Hyderabad',
  'Pune',
  'Mumbai',
  'Delhi NCR',
  'Remote',
];

export default function JobPreferencesSection({
  jobPreferences = {},
  onSave,
  isSaving = false,
}) {
  const [formData, setFormData] = useState({
    current_city: jobPreferences?.current_city || 'Bangalore',
    current_state: jobPreferences?.current_state || 'Karnataka',
    current_country: jobPreferences?.current_country || 'India',
    preferred_locations: Array.isArray(jobPreferences?.preferred_locations)
      ? jobPreferences.preferred_locations
      : ['Bangalore', 'Chennai', 'Remote'],
    willing_to_relocate: jobPreferences?.willing_to_relocate || 'Yes',
    work_mode: jobPreferences?.work_mode || 'hybrid',
    minimum_salary: jobPreferences?.minimum_salary || 800000,
    maximum_commute_distance: jobPreferences?.maximum_commute_distance || 25,
  });

  const [customLoc, setCustomLoc] = useState('');

  const handleAddLocation = (loc) => {
    const target = (loc || customLoc).trim();
    if (!target) return;
    if (!formData.preferred_locations.includes(target)) {
      setFormData((prev) => ({
        ...prev,
        preferred_locations: [...prev.preferred_locations, target],
      }));
    }
    setCustomLoc('');
  };

  const handleRemoveLocation = (loc) => {
    setFormData((prev) => ({
      ...prev,
      preferred_locations: prev.preferred_locations.filter((l) => l !== loc),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card
      title="Job & Location Preferences"
      subtitle="Configure geographic filters, relocation flexibility, work mode, and target compensation"
      icon={MapPin}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Current Location */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
            Current Location
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                City
              </label>
              <input
                type="text"
                value={formData.current_city}
                onChange={(e) => setFormData({ ...formData, current_city: e.target.value })}
                placeholder="e.g. Bangalore"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                State
              </label>
              <input
                type="text"
                value={formData.current_state}
                onChange={(e) => setFormData({ ...formData, current_state: e.target.value })}
                placeholder="e.g. Karnataka"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Country
              </label>
              <input
                type="text"
                value={formData.current_country}
                onChange={(e) => setFormData({ ...formData, current_country: e.target.value })}
                placeholder="India"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Preferred Locations */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 block">
            Preferred Job Locations
          </span>

          {/* Quick-Pick Location Badges */}
          <div>
            <span className="text-[10px] text-slate-400 block mb-1.5">Common Tech Hubs (Click to add):</span>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {COMMON_LOCATIONS.map((loc) => {
                const isSelected = formData.preferred_locations.includes(loc);
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => !isSelected && handleAddLocation(loc)}
                    disabled={isSelected}
                    className={`text-[11px] px-2 py-0.5 rounded-lg transition-all ${
                      isSelected
                        ? 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed'
                        : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    + {loc}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Selected Location Tags */}
          <div className="flex flex-wrap items-center gap-1.5 min-h-[32px] p-2 rounded-xl bg-slate-950 border border-slate-800">
            {formData.preferred_locations.length === 0 ? (
              <span className="text-xs text-slate-500">No preferred locations selected.</span>
            ) : (
              formData.preferred_locations.map((loc) => (
                <span
                  key={loc}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-brand-950 border border-brand-800/60 text-brand-300"
                >
                  <MapPin className="w-3 h-3 text-brand-400" />
                  <span>{loc}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveLocation(loc)}
                    className="p-0.5 hover:text-rose-400 text-slate-400 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))
            )}
          </div>

          {/* Custom Location input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={customLoc}
              onChange={(e) => setCustomLoc(e.target.value)}
              placeholder="Add custom city or state (e.g. Noida, Kochi)..."
              className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
            />
            <Button
              size="sm"
              variant="outline"
              type="button"
              onClick={() => handleAddLocation(customLoc)}
              icon={Plus}
            >
              Add City
            </Button>
          </div>
        </div>

        {/* Work Mode & Relocation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Work Mode Preference
            </label>
            <select
              value={formData.work_mode}
              onChange={(e) => setFormData({ ...formData, work_mode: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500 capitalize"
            >
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">On-site</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Willingness to Relocate
            </label>
            <select
              value={formData.willing_to_relocate}
              onChange={(e) => setFormData({ ...formData, willing_to_relocate: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="Within selected states only">Within selected states only</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Minimum Expected Annual Salary (INR ₹)
            </label>
            <input
              type="number"
              step="50000"
              value={formData.minimum_salary}
              onChange={(e) => setFormData({ ...formData, minimum_salary: parseInt(e.target.value) || 0 })}
              placeholder="800000"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Max Commute Distance (km)
            </label>
            <input
              type="number"
              value={formData.maximum_commute_distance}
              onChange={(e) => setFormData({ ...formData, maximum_commute_distance: parseInt(e.target.value) || 0 })}
              placeholder="25"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button type="submit" variant="primary" size="md" disabled={isSaving} icon={Check}>
            {isSaving ? 'Saving...' : 'Save Job Preferences'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
