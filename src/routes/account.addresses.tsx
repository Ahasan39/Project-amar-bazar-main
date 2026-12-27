import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Plus, Trash2, X } from "lucide-react";
import { AccountAuthGate } from "@/components/AccountAuthGate";
import { isValidBdPhone, useAuth } from "@/lib/auth";

export const Route = createFileRoute("/account/addresses")({
  component: AddressesPage,
});

function AddressesPage() {
  const { user, isAuthenticated, addresses, addAddress, removeAddress, setDefaultAddress } =
    useAuth();
  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState("Home");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [isDefault, setIsDefault] = useState(true);
  const [error, setError] = useState<string | null>(null);

  if (!isAuthenticated) {
    return (
      <AccountAuthGate
        title="Sign in to manage delivery addresses"
        description="Save your home or office delivery locations for faster checkout across Bangladesh."
      />
    );
  }

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!address.trim()) {
      setError("Please enter a street address.");
      return;
    }
    const phoneToUse = phone.trim() || user?.phone || "";
    if (!isValidBdPhone(phoneToUse)) {
      setError("Please enter a valid Bangladesh mobile number (e.g. +880 1820-007128).");
      return;
    }
    setError(null);
    addAddress({ label, address, phone: phoneToUse, isDefault });
    setAddress("");
    setLabel("Home");
    setShowForm(false);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <h2 className="text-lg font-bold text-foreground">My Addresses</h2>
        <button
          type="button"
          onClick={() => {
            setPhone(user?.phone ?? "");
            setShowForm((v) => !v);
            setError(null);
          }}
          className="inline-flex items-center gap-1 text-sm bg-primary text-primary-foreground px-3.5 py-1.5 rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          {showForm ? <X size={14} /> : <Plus size={14} />}
          {showForm ? "Cancel" : "Add New"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-5 border border-border rounded-lg p-4 bg-muted/40 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="addr-label"
                className="block text-xs font-medium text-foreground mb-1"
              >
                Label
              </label>
              <input
                id="addr-label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Home / Office"
                className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="addr-phone"
                className="block text-xs font-medium text-foreground mb-1"
              >
                Contact Phone
              </label>
              <input
                id="addr-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 18XX-XXXXXX"
                required
                className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="addr-street" className="block text-xs font-medium text-foreground mb-1">
              Full Delivery Address
            </label>
            <textarea
              id="addr-street"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House, road, area, Dhaka..."
              required
              className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="accent-primary"
            />
            Set as default delivery address
          </label>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <div>
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-xs font-semibold hover:bg-primary/90 transition-colors"
            >
              Save Address
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="text-center py-10">
          <MapPin className="mx-auto text-muted-foreground" size={38} />
          <p className="mt-3 text-sm text-muted-foreground">No saved delivery addresses yet.</p>
          {!showForm && (
            <button
              type="button"
              onClick={() => {
                setPhone(user?.phone ?? "");
                setShowForm(true);
              }}
              className="mt-4 inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Plus size={15} />
              Add Your First Address
            </button>
          )}
        </div>
      ) : (
        <ul className="space-y-3">
          {addresses.map((item) => (
            <li key={item.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-primary mt-0.5 flex-shrink-0" size={18} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-foreground text-sm">{item.label}</p>
                    {item.isDefault && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{item.address}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.phone}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!item.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(item.id)}
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      Make Default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeAddress(item.id)}
                    aria-label={`Delete ${item.label} address`}
                    className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
