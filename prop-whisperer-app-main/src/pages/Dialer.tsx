import { Phone, MessageSquare } from 'lucide-react';

export default function Dialer() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-1">Dialer</h1>
        <p className="text-muted-foreground">Power dialer and SMS messaging.</p>
      </div>
      <div className="glass-card p-12 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Phone className="w-7 h-7 text-primary" />
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-2">Coming Soon</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The power dialer with Twilio integration, SMS conversations, and call recording will be available here. Connect your Twilio credentials to get started.
        </p>
      </div>
    </div>
  );
}
