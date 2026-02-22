import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, MapPin, BedDouble, Bath, Ruler, Calendar, Home,
  Brain, BarChart3, UserSearch, FileText, Phone, Mail,
  MessageSquare, ChevronRight, RefreshCw, DollarSign,
  AlertTriangle, CheckCircle, Clock, Send, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import StatusBadge from '@/components/StatusBadge';
import DealGradeBadge from '@/components/DealGradeBadge';
import { useToast } from '@/hooks/use-toast';
import type { Property, AIAnalysis, ActivityItem, Note, DealGrade, Confidence } from '@/types';

// Mock property for detail view
const mockProperty: Property = {
  id: '2', address: '892 Maple Drive', city: 'Falls Church', state: 'VA', zip: '22046',
  list_price: 275000, bedrooms: 3, bathrooms: 1, sqft: 1200, year_built: 1972,
  lot_size: 4800, property_type: 'Single Family', status: 'warm',
  owner_name: 'Maria Santos', owner_phone: ['+17035551234'],
  created_by: 'user-1', created_at: '2026-02-19T14:30:00Z',
  follow_up_date: '2026-02-25', priority: 'high', status_changed_at: null,
  team_id: null, list_id: null, raw_realestate_data: null,
  rental_data: { rent: 2100, rentRangeLow: 1800, rentRangeHigh: 2400, comparables: [
    { address: '456 Oak Ave, Falls Church VA 22046', rent: 2000, bedrooms: 3, bathrooms: 2, sqft: 1300, distance: 0.3, latitude: 38.88, longitude: -77.17, propertyType: 'Single Family', yearBuilt: 1980, status: 'Active' },
    { address: '123 Walnut St, Falls Church VA 22046', rent: 2200, bedrooms: 3, bathrooms: 1, sqft: 1250, distance: 0.5, latitude: 38.89, longitude: -77.16, propertyType: 'Single Family', yearBuilt: 1975, status: 'Active' },
  ]},
  rental_fetched_at: '2026-02-20T10:00:00Z',
  sold_data: { price: 340000, priceRangeLow: 310000, priceRangeHigh: 370000, comparables: [
    { address: '789 Elm Ct, Falls Church VA 22046', price: 335000, bedrooms: 3, bathrooms: 1, sqft: 1180, distance: 0.4, soldDate: '2025-12-10', latitude: 38.88, longitude: -77.17, propertyType: 'Single Family', yearBuilt: 1970, lotSize: 5000, status: 'Sold' },
  ]},
  sold_fetched_at: '2026-02-20T10:00:00Z',
  ai_analysis: {
    arv: 350000, arv_reasoning: 'Based on 8 comparable sales within 1 mile in the last 6 months, adjusted for condition and lot size.',
    rental_arv: 320000, rental_arv_reasoning: 'Using a 6% cap rate on estimated $1,900/mo rent.',
    repair_estimate: 45000,
    repair_breakdown: { Kitchen: 15000, Bathroom: 8000, Flooring: 7000, Paint: 3000, HVAC: 6000, Roof: 4000, Misc: 2000 },
    max_allowable_offer: 200000, deal_grade: 'A' as DealGrade,
    risk_factors: ['Built in 1972 — potential lead paint', 'Single bathroom limits buyer pool', 'Roof may need replacement within 5 years'],
    recommendation: 'Strong deal. The property is significantly under ARV even with repairs. Owner appears motivated. Recommend aggressive offer at or slightly above MAO.',
    confidence: 'high' as Confidence,
  },
  ai_analyzed_at: '2026-02-20T12:00:00Z',
};

const mockNotes: Note[] = [
  { id: 'n1', property_id: '2', user_id: 'u1', content: 'Spoke with Maria — she\'s motivated to sell. Inherited the property and lives out of state. Wants a quick close.', created_at: '2026-02-20T14:00:00Z', user: { full_name: 'Mike Smith', avatar_url: null } },
  { id: 'n2', property_id: '2', user_id: 'u1', content: 'Needs to close by March 15. Flexible on price if we can guarantee timeline.', created_at: '2026-02-19T16:00:00Z', user: { full_name: 'Mike Smith', avatar_url: null } },
];

const mockActivity: ActivityItem[] = [
  { id: 'a1', type: 'note', content: 'Spoke with Maria — she\'s motivated to sell.', user: 'Mike Smith', created_at: '2026-02-20T14:00:00Z' },
  { id: 'a2', type: 'call', content: 'Called +17035551234 (185s)', status: 'completed', user: 'Mike Smith', created_at: '2026-02-20T13:30:00Z' },
  { id: 'a3', type: 'status_change', content: 'Status changed from new to warm', user: 'Mike Smith', created_at: '2026-02-20T10:00:00Z' },
  { id: 'a4', type: 'note', content: 'Needs to close by March 15.', user: 'Mike Smith', created_at: '2026-02-19T16:00:00Z' },
  { id: 'a5', type: 'email', content: 'Property Details: 892 Maple Drive', status: 'sent', user: 'Mike Smith', created_at: '2026-02-19T15:00:00Z' },
];

const formatPrice = (price: number | null) => {
  if (!price) return '—';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
};

const formatDateTime = (d: string) => new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

const activityIcons: Record<string, typeof Phone> = {
  note: FileText,
  call: Phone,
  email: Mail,
  sms: MessageSquare,
  status_change: RefreshCw,
};

export default function PropertyDetail() {
  const { id } = useParams();
  const [property] = useState(mockProperty);
  const [notes] = useState(mockNotes);
  const [activity] = useState(mockActivity);
  const [newNote, setNewNote] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const { toast } = useToast();
  const analysis = property.ai_analysis;

  const handleAction = (action: string) => {
    toast({ title: action, description: 'Connect API to enable this feature.' });
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); toast({ title: 'Analysis Complete', description: 'AI analysis updated (mock).' }); }, 2000);
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    toast({ title: 'Note Added', description: 'Connect API to save notes.' });
    setNewNote('');
  };

  const confidenceColor = (c: Confidence) => c === 'high' ? 'text-status-closed' : c === 'medium' ? 'text-status-warm' : 'text-muted-foreground';

  return (
    <div className="p-8 max-w-6xl">
      {/* Back */}
      <Link to="/leads" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Leads
      </Link>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-foreground">{property.address}</h1>
            <StatusBadge status={property.status} />
            {analysis && <DealGradeBadge grade={analysis.deal_grade} />}
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {property.city}, {property.state} {property.zip}</span>
            <span className="flex items-center gap-1"><Home className="w-3.5 h-3.5" /> {property.property_type}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Built {property.year_built}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-foreground">{formatPrice(property.list_price)}</p>
          <p className="text-xs text-muted-foreground">List Price</p>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: BedDouble, label: 'Beds', value: property.bedrooms },
          { icon: Bath, label: 'Baths', value: property.bathrooms },
          { icon: Ruler, label: 'Sqft', value: property.sqft?.toLocaleString() },
          { icon: DollarSign, label: 'Lot', value: property.lot_size ? `${property.lot_size.toLocaleString()} sqft` : '—' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <stat.icon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{stat.value ?? '—'}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Button onClick={handleAnalyze} disabled={analyzing} className="gap-2">
          {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
          {analyzing ? 'Analyzing...' : 'AI Analysis'}
        </Button>
        <Button variant="outline" onClick={() => handleAction('Rental Comps')} className="gap-2"><BarChart3 className="w-4 h-4" /> Rental Comps</Button>
        <Button variant="outline" onClick={() => handleAction('Sold Comps')} className="gap-2"><BarChart3 className="w-4 h-4" /> Sold Comps</Button>
        <Button variant="outline" onClick={() => handleAction('Skip Trace')} className="gap-2"><UserSearch className="w-4 h-4" /> Skip Trace</Button>
        <Button variant="outline" onClick={() => handleAction('Send Email')} className="gap-2"><Mail className="w-4 h-4" /> Email</Button>
        <Button variant="outline" onClick={() => handleAction('Call')} className="gap-2"><Phone className="w-4 h-4" /> Call</Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="analysis" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
          <TabsTrigger value="comps">Comps</TabsTrigger>
          <TabsTrigger value="owner">Owner Info</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Analysis Tab */}
        <TabsContent value="analysis">
          {analysis ? (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">After Repair Value</p>
                  <p className="text-xl font-bold text-foreground">{formatPrice(analysis.arv)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{analysis.arv_reasoning.slice(0, 80)}...</p>
                </div>
                <div className="glass-card p-5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Max Allowable Offer</p>
                  <p className="text-xl font-bold text-primary">{formatPrice(analysis.max_allowable_offer)}</p>
                  <p className="text-xs text-muted-foreground mt-1">70% rule applied</p>
                </div>
                <div className="glass-card p-5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Repair Estimate</p>
                  <p className="text-xl font-bold text-status-warm">{formatPrice(analysis.repair_estimate)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{Object.keys(analysis.repair_breakdown).length} categories</p>
                </div>
              </div>

              {/* Repair Breakdown */}
              <div className="glass-card p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">Repair Breakdown</h3>
                <div className="space-y-3">
                  {Object.entries(analysis.repair_breakdown).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{key}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${(val / analysis.repair_estimate) * 100}%` }} />
                        </div>
                        <span className="text-sm font-medium text-foreground w-16 text-right">{formatPrice(val)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendation */}
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-sm font-semibold text-foreground">Recommendation</h3>
                  <span className={`text-xs font-medium ${confidenceColor(analysis.confidence)}`}>
                    {analysis.confidence} confidence
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{analysis.recommendation}</p>
              </div>

              {/* Risk Factors */}
              {analysis.risk_factors.length > 0 && (
                <div className="glass-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-status-warm" /> Risk Factors</h3>
                  <ul className="space-y-2">
                    {analysis.risk_factors.map((risk, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-status-warm mt-2 shrink-0" /> {risk}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <Brain className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground mb-4">No analysis yet</p>
              <Button onClick={handleAnalyze} className="gap-2"><Brain className="w-4 h-4" /> Run AI Analysis</Button>
            </div>
          )}
        </TabsContent>

        {/* Comps Tab */}
        <TabsContent value="comps">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Rental Comps */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Rental Comps</h3>
                {property.rental_fetched_at && <span className="text-xs text-muted-foreground">Updated {formatDateTime(property.rental_fetched_at)}</span>}
              </div>
              {property.rental_data ? (
                <div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-foreground">${property.rental_data.rent.toLocaleString()}</span>
                    <span className="text-sm text-muted-foreground">/mo est.</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">Range: ${property.rental_data.rentRangeLow.toLocaleString()} – ${property.rental_data.rentRangeHigh.toLocaleString()}</p>
                  <div className="space-y-3">
                    {property.rental_data.comparables.map((comp, i) => (
                      <div key={i} className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium text-foreground">${comp.rent.toLocaleString()}/mo</p>
                        <p className="text-xs text-muted-foreground">{comp.address}</p>
                        <p className="text-xs text-muted-foreground">{comp.bedrooms}bd / {comp.bathrooms}ba · {comp.sqft.toLocaleString()} sqft · {comp.distance} mi</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground text-sm mb-3">No rental data</p>
                  <Button variant="outline" size="sm" onClick={() => handleAction('Rental Comps')}>Fetch Rental Comps</Button>
                </div>
              )}
            </div>

            {/* Sold Comps */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Sold Comps</h3>
                {property.sold_fetched_at && <span className="text-xs text-muted-foreground">Updated {formatDateTime(property.sold_fetched_at)}</span>}
              </div>
              {property.sold_data ? (
                <div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-foreground">{formatPrice(property.sold_data.price)}</span>
                    <span className="text-sm text-muted-foreground">est. value</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">Range: {formatPrice(property.sold_data.priceRangeLow)} – {formatPrice(property.sold_data.priceRangeHigh)}</p>
                  <div className="space-y-3">
                    {property.sold_data.comparables.map((comp, i) => (
                      <div key={i} className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium text-foreground">{formatPrice(comp.price)}</p>
                        <p className="text-xs text-muted-foreground">{comp.address}</p>
                        <p className="text-xs text-muted-foreground">{comp.bedrooms}bd / {comp.bathrooms}ba · {comp.sqft.toLocaleString()} sqft · Sold {comp.soldDate}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground text-sm mb-3">No sold data</p>
                  <Button variant="outline" size="sm" onClick={() => handleAction('Sold Comps')}>Fetch Sold Comps</Button>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Owner Tab */}
        <TabsContent value="owner">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Owner Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Name</p>
                  <p className="text-sm font-medium text-foreground">{property.owner_name || '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                  {property.owner_phone?.length ? (
                    property.owner_phone.map((ph) => (
                      <p key={ph} className="text-sm font-medium text-foreground">{ph}</p>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No phone — run Skip Trace</p>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Follow Up</p>
                <p className="text-sm font-medium text-foreground">{property.follow_up_date ? new Date(property.follow_up_date).toLocaleDateString() : 'Not set'}</p>
                {property.priority && (
                  <div className="mt-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Priority</p>
                    <p className={`text-sm font-medium capitalize ${property.priority === 'high' ? 'text-destructive' : property.priority === 'medium' ? 'text-status-warm' : 'text-muted-foreground'}`}>{property.priority}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes">
          <div className="space-y-4">
            {/* New note */}
            <div className="glass-card p-5">
              <Textarea placeholder="Add a note..." value={newNote} onChange={(e) => setNewNote(e.target.value)} className="mb-3 min-h-[80px]" />
              <Button onClick={handleAddNote} disabled={!newNote.trim()} size="sm" className="gap-2"><Send className="w-3 h-3" /> Add Note</Button>
            </div>
            {/* Existing notes */}
            {notes.map((note) => (
              <div key={note.id} className="glass-card p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground">{note.user.full_name}</p>
                  <p className="text-xs text-muted-foreground">{formatDateTime(note.created_at)}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{note.content}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <div className="glass-card p-5">
            <div className="space-y-0">
              {activity.map((item, i) => {
                const Icon = activityIcons[item.type] || FileText;
                return (
                  <div key={item.id} className="flex gap-4 pb-6 last:pb-0">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                      {i < activity.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                    </div>
                    <div className="pb-2 min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-medium text-foreground">{item.user}</p>
                        <span className="text-xs text-muted-foreground capitalize">{item.type.replace('_', ' ')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.content}</p>
                      <p className="text-xs text-muted-foreground mt-1">{formatDateTime(item.created_at)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
