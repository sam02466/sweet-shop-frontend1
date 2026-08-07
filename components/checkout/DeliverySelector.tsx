import { RadioGroup } from "@/components/ui/RadioGroup";
import type { OrderType } from "@/lib/types";

interface DeliverySelectorProps {
  value: OrderType;
  onChange: (value: OrderType) => void;
  error?: string;
}

export function DeliverySelector({ value, onChange, error }: DeliverySelectorProps) {
  return (
    <RadioGroup
      name="orderType"
      label="How would you like your order?"
      value={value}
      onChange={(v) => onChange(v as OrderType)}
      error={error}
      options={[
        { value: "DELIVERY", label: "Delivery", description: "To your address" },
        { value: "PICKUP", label: "Pickup", description: "From the shop" },
      ]}
    />
  );
}
