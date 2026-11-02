import { InfoPage, InfoSection } from "@/components/layout/info-page";

export const metadata = {
  title: "Variant Guide",
  description:
    "How to choose capacity, power and colour for Mukto Mart accessories.",
};

export default function VariantGuidePage() {
  return (
    <InfoPage
      title="Variant Guide"
      intro="Most accessories come in a capacity or model option plus a colour. Here is how to pick."
    >
      <InfoSection title="Common variant types">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Capacity:</strong> power banks (10,000 / 20,000mAh), SSDs
            (512GB / 1TB), air fryers (4.5L / 6L).
          </li>
          <li>
            <strong>Power or model:</strong> GaN chargers (65W / 100W), routers
            (AC1200 / AX1800), cameras (2K / 4K), mini UPS (9V / 12V).
          </li>
          <li>
            <strong>Colour:</strong> black, white or silver, as shown on each
            product.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Not sure which one fits?">
        <p>
          Check the voltage on your router adapter before picking a mini UPS,
          and the wattage your laptop needs before picking a charger. If in
          doubt, call the hotline and we will help you choose.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
