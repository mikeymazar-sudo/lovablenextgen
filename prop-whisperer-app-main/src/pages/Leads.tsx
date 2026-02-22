import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Upload, Plus, Filter, Building2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import StatusBadge from '@/components/StatusBadge';
import DealGradeBadge from '@/components/DealGradeBadge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { Property, PropertyStatus, DealGrade } from '@/types';

const statusTabs: { label: string; value: string }[] = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'Warm', value: 'warm' },
  { label: 'Reach Out', value: 'reach_out' },
  { label: 'Closed', value: 'closed' },
];

// Extended mock data
const mockProperties: Property[] = [
  { id: '1', address: '1425 Oak Avenue', city: 'Arlington', state: 'VA', zip: '22205', list_price: 385000, bedrooms: 4, bathrooms: 2, sqft: 1850, year_built: 1988, lot_size: 6200, property_type: 'Single Family', status: 'new', owner_name: 'Robert Chen', owner_phone: ['+17035551234'], created_by: '', created_at: '2026-02-20T10:00:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: { arv: 440000, arv_reasoning: '', rental_arv: 400000, rental_arv_reasoning: '', repair_estimate: 30000, repair_breakdown: {}, max_allowable_offer: 278000, deal_grade: 'B' as DealGrade, risk_factors: [], recommendation: '', confidence: 'medium' }, ai_analyzed_at: '2026-02-20T12:00:00Z', team_id: null, follow_up_date: null, priority: null, status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '2', address: '892 Maple Drive', city: 'Falls Church', state: 'VA', zip: '22046', list_price: 275000, bedrooms: 3, bathrooms: 1, sqft: 1200, year_built: 1972, lot_size: 4800, property_type: 'Single Family', status: 'warm', owner_name: 'Maria Santos', owner_phone: null, created_by: '', created_at: '2026-02-19T14:30:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: { arv: 350000, arv_reasoning: '', rental_arv: 320000, rental_arv_reasoning: '', repair_estimate: 45000, repair_breakdown: {}, max_allowable_offer: 200000, deal_grade: 'A' as DealGrade, risk_factors: [], recommendation: '', confidence: 'high' }, ai_analyzed_at: '2026-02-19T15:00:00Z', team_id: null, follow_up_date: '2026-02-25', priority: 'high', status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '3', address: '3301 Elm Street', city: 'Fairfax', state: 'VA', zip: '22030', list_price: 420000, bedrooms: 5, bathrooms: 3, sqft: 2400, year_built: 2001, lot_size: 8500, property_type: 'Single Family', status: 'reach_out', owner_name: 'James Wilson', owner_phone: ['+17035559876'], created_by: '', created_at: '2026-02-18T09:15:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: null, priority: 'medium', status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '4', address: '567 Pine Court', city: 'Reston', state: 'VA', zip: '20191', list_price: 310000, bedrooms: 3, bathrooms: 2, sqft: 1650, year_built: 1995, lot_size: 5500, property_type: 'Townhouse', status: 'closed', owner_name: 'Patricia Lee', owner_phone: ['+17035555555'], created_by: '', created_at: '2026-02-17T16:45:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: { arv: 380000, arv_reasoning: '', rental_arv: 350000, rental_arv_reasoning: '', repair_estimate: 20000, repair_breakdown: {}, max_allowable_offer: 246000, deal_grade: 'C' as DealGrade, risk_factors: [], recommendation: '', confidence: 'medium' }, ai_analyzed_at: '2026-02-17T18:00:00Z', team_id: null, follow_up_date: null, priority: null, status_changed_at: '2026-02-20T10:00:00Z', list_id: null, raw_realestate_data: null },
  { id: '5', address: '2100 Birch Lane', city: 'McLean', state: 'VA', zip: '22101', list_price: 550000, bedrooms: 4, bathrooms: 3, sqft: 2800, year_built: 2005, lot_size: 10000, property_type: 'Single Family', status: 'new', owner_name: 'David Kim', owner_phone: null, created_by: '', created_at: '2026-02-21T08:00:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: null, priority: null, status_changed_at: null, list_id: null, raw_realestate_data: null },
  { id: '6', address: '789 Cedar Blvd', city: 'Alexandria', state: 'VA', zip: '22301', list_price: 295000, bedrooms: 2, bathrooms: 1, sqft: 1000, year_built: 1965, lot_size: 3800, property_type: 'Condo', status: 'warm', owner_name: 'Susan Taylor', owner_phone: ['+17035552222'], created_by: '', created_at: '2026-02-16T11:20:00Z', rental_data: null, rental_fetched_at: null, sold_data: null, sold_fetched_at: null, ai_analysis: null, ai_analyzed_at: null, team_id: null, follow_up_date: '2026-02-23', priority: 'high', status_changed_at: null, list_id: null, raw_realestate_data: null },
];

const formatPrice = (price: number | null) => {
  if (!price) return '—';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
};

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export default function Leads() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [lookupOpen, setLookupOpen] = useState(false);
  const [lookupAddress, setLookupAddress] = useState('');
  const { toast } = useToast();

  const filteredProperties = mockProperties.filter((p) => {
    const matchesStatus = activeTab === 'all' || p.status === activeTab;
    const matchesSearch = !search || p.address.toLowerCase().includes(search.toLowerCase()) || (p.owner_name?.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const handleLookup = () => {
    toast({ title: 'Property Lookup', description: `Searching for "${lookupAddress}"... (connect API to enable)` });
    setLookupOpen(false);
    setLookupAddress('');
  };

  const handleCSVImport = () => {
    toast({ title: 'CSV Import', description: 'Connect API endpoint to enable bulk imports.' });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Leads</h1>
          <p className="text-muted-foreground">{mockProperties.length} total properties</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleCSVImport} className="gap-2">
            <Upload className="w-4 h-4" /> Import CSV
          </Button>
          <Dialog open={lookupOpen} onOpenChange={setLookupOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2"><Plus className="w-4 h-4" /> Lookup Property</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Property Lookup</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Address</Label>
                  <Input placeholder="123 Main St, Arlington VA 22205" value={lookupAddress} onChange={(e) => setLookupAddress(e.target.value)} />
                </div>
                <Button onClick={handleLookup} disabled={lookupAddress.length < 3} className="w-full">Search</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center bg-muted rounded-lg p-1">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.value ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search address or owner..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Property</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Owner</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Price</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Beds/Baths</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Sqft</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Grade</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Added</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((property, i) => (
                <motion.tr
                  key={property.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <td className="p-4">
                    <Link to={`/leads/${property.id}`} className="block">
                      <p className="font-medium text-foreground hover:text-primary transition-colors">{property.address}</p>
                      <p className="text-xs text-muted-foreground">{property.city}, {property.state} {property.zip}</p>
                    </Link>
                  </td>
                  <td className="p-4 text-sm text-foreground">{property.owner_name || '—'}</td>
                  <td className="p-4 text-sm font-medium text-foreground">{formatPrice(property.list_price)}</td>
                  <td className="p-4 text-sm text-muted-foreground">{property.bedrooms ?? '—'} / {property.bathrooms ?? '—'}</td>
                  <td className="p-4 text-sm text-muted-foreground">{property.sqft?.toLocaleString() ?? '—'}</td>
                  <td className="p-4">{property.ai_analysis ? <DealGradeBadge grade={property.ai_analysis.deal_grade} /> : <span className="text-xs text-muted-foreground">—</span>}</td>
                  <td className="p-4"><StatusBadge status={property.status} /></td>
                  <td className="p-4 text-sm text-muted-foreground">{formatDate(property.created_at)}</td>
                </motion.tr>
              ))}
              {filteredProperties.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-12 text-center">
                    <Building2 className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground">No properties found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
