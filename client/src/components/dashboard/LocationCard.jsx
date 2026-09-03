import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, DollarSign, Globe, CheckCircle2, ChevronRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { DEMO_LOCATION_PREFERENCES } from '../../utils/demoData';

export default function LocationCard() {
  const data = DEMO_LOCATION_PREFERENCES;

  return (
    <Card
      title="Preferred Locations & Work Mode"
      subtitle="Geographic matching parameters for job alerts"
      icon={MapPin}
      action={
        <Link
          to="/profile"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>Edit</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="space-y-3.5">
        {/* Work mode indicator */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-cyan-400" />
            <div>
              <p className="text-xs font-semibold text-slate-200">{data.workMode}</p>
              <p className="text-[11px] text-slate-400">Relocation Willing: {data.willingToRelocate ? 'Yes (Any Tier 1 Tech Hub)' : 'No'}</p>
            </div>
          </div>
          <Badge variant="cyan" size="sm">Active</Badge>
        </div>

        {/* Location Pills */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Target Cities & Priority
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {data.preferredLocations.map((loc, idx) => (
              <div
                key={idx}
                className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">{loc.city}</span>
                  <span className="text-[10px] text-brand-400 font-medium">{loc.priority}</span>
                </div>
                <span className="text-[10px] text-slate-400">{loc.state}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Target Compensation */}
        <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-300">Target Starting Package:</span>
          </div>
          <span className="text-xs font-bold text-emerald-400">
            ₹{data.targetSalaryMin} - ₹{data.targetSalaryMax}
          </span>
        </div>
      </div>
    </Card>
  );
}
