import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Plus } from "lucide-react";

export const Route = createFileRoute("/account/addresses")({
  component: AddressesPage,
});

function AddressesPage() {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-foreground">My Addresses</h2>
        <button className="flex items-center gap-1 text-sm bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:bg-primary/90">
          <Plus size={14} /> Add New
        </button>
      </div>
      <div className="border border-border rounded-lg p-4">
        <div className="flex items-start gap-3">
          <MapPin className="text-primary mt-0.5" size={18} />
          <div className="flex-1">
            <p className="font-semibold text-foreground text-sm">Default Address</p>
            <p className="text-sm text-muted-foreground mt-1">House 12, Road 5, Dhanmondi, Dhaka 1205</p>
            <p className="text-xs text-muted-foreground mt-1">+880 1XXX-XXXXXX</p>
          </div>
          <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary font-medium">Default</span>
        </div>
      </div>
    </div>
  );
}
