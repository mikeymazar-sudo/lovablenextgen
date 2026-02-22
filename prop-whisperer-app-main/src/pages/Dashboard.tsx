import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, Phone, DollarSign, ArrowRight, Clock } from 'lucide-react';
import StatsCard from '@/components/StatsCard';
import StatusBadge from '@/components/StatusBadge';
import type { Property, PropertyStatus } from '@/types';

// Mock data for dashboard
const mockStats = {
  totalLeads: 247,
  warmLeads: 38,
  callsToday: 12,
  dealsThisMonth: 3,
};

const mockRecentLeads: Property[] = [
  { id: '1', address: '1425 Oak Avenue', city: 'Arlington', state: 'VA', zip: '22205', list_price: 385000, bedrooms: 4, bathrooms: 2, sqft: 1850, year_built: 1988, lot_size: 6200, property_type: 'Single Family', status: 'new', owner_name: 'Robert Chen', owner_phone: ['+17035551234'], created_by: '', created_at: '2026-02-20T10:00:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: null, priority: null, status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '2', address: '892 Maple Drive', city: 'Falls Church', state: 'VA', zip: '22046', list_price: 275000, bedrooms: 3, bathrooms: 1, sqft: 1200, year_built: 1972, lot_size: 4800, property_type: 'Single Family', status: 'warm', owner_name: 'Maria Santos', owner_phone: null, created_by: '', created_at: '2026-02-19T14:30:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: '2026-02-25', priority: 'high', status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '3', address: '3301 Elm Street', city: 'Fairfax', state: 'VA', zip: '22030', list_price: 420000, bedrooms: 5, bathrooms: 3, sqft: 2400, year_built: 2001, lot_size: 8500, property_type: 'Single Family', status: 'reach_out', owner_name: 'James Wilson', owner_phone: ['+17035559876'], created_by: '', created_at: '2026-02-18T09:15:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: null, priority: 'medium', status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '4', address: '567 Pine Court', city: 'Reston', state: 'VA', zip: '20191', list_price: 310000, bedrooms: 3, bathrooms: 2, sqft: 1650, year_built: 1995, lot_size: 5500, property_type: 'Townhouse', status: 'closed', owner_name: 'Patricia Lee', owner_phone: ['+17035555555'], created_by: '', created_at: '2026-02-17T16:45:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: null, priority: null, status_changed_at: '2026-02-20T10:00:00Z', list_id: null, raw_realestate_data: null },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const [stats] = useState(mockStats);
  const [recentLeads] = useState(mockRecentLeads);

  const formatPrice = (price: number | null) => {
    if (!price) return '—';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-1">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your pipeline and activity.</p>
      </div>

      {/* Stats Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div variants={item}><StatsCard title="Total Leads" value={stats.totalLeads} icon={Building2} trend={{ value: 12, positive: true }} subtitle="this month" /></motion.div>
        <motion.div variants={item}><StatsCard title="Warm Leads" value={stats.warmLeads} icon={TrendingUp} trend={{ value: 8, positive: true }} subtitle="active" /></motion.div>
        <motion.div variants={item}><StatsCard title="Calls Today" value={stats.callsToday} icon={Phone} subtitle="across team" /></motion.div>
        <motion.div variants={item}><StatsCard title="Deals Closed" value={stats.dealsThisMonth} icon={DollarSign} trend={{ value: 50, positive: true }} subtitle="this month" /></motion.div>
      </motion.div>

      {/* Recent Leads */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Leads</h2>
          <Link to="/leads" className="text-sm text-primary hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Property</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Owner</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Price</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Added</th>
              </tr>
            </thead>
            <tbody>
              {recentLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <Link to={`/leads/${lead.id}`} className="hover:text-primary transition-colors">
                      <p className="font-medium text-foreground">{lead.address}</p>
                      <p className="text-xs text-muted-foreground">{lead.city}, {lead.state} {lead.zip}</p>
                    </Link>
                  </td>
                  <td className="p-4 text-sm text-foreground">{lead.owner_name || '—'}</td>
                  <td className="p-4 text-sm font-medium text-foreground">{formatPrice(lead.list_price)}</td>
                  <td className="p-4"><StatusBadge status={lead.status} /></td>
                  <td className="p-4 text-sm text-muted-foreground flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> {formatDate(lead.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
