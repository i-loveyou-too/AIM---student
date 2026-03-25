import { AccountSummaryCard } from "@/components/settings/account-summary-card";
import { SettingsHeader } from "@/components/settings/settings-header";
import { SettingsRow } from "@/components/settings/settings-row";
import { SettingsSection } from "@/components/settings/settings-section";
import { SettingsToggleRow } from "@/components/settings/settings-toggle-row";
import { settingsPageContent } from "@/lib/mock-data/settings";

export function SettingsOverview() {
  const content = settingsPageContent;

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pb-28 pt-4">
        <div className="space-y-6">
          <SettingsHeader title={content.title} />
          <AccountSummaryCard summary={content.accountSummary} />

          <SettingsSection title={content.accountSection.title}>
            {content.accountSection.items.map((item, index) => (
              <SettingsRow
                key={item.id}
                item={item}
                last={index === content.accountSection.items.length - 1}
              />
            ))}
          </SettingsSection>

          <SettingsSection title="알림 설정">
            {content.notificationItems.map((item, index) => (
              <SettingsToggleRow
                key={item.id}
                item={item}
                last={index === content.notificationItems.length - 1}
              />
            ))}
          </SettingsSection>

          <SettingsSection title={content.learningSection.title}>
            {content.learningSection.items.map((item, index) => (
              <SettingsRow
                key={item.id}
                item={item}
                last={index === content.learningSection.items.length - 1}
              />
            ))}
          </SettingsSection>

          <SettingsSection title={content.supportSection.title}>
            {content.supportSection.items.map((item, index) => (
              <SettingsRow
                key={item.id}
                item={item}
                last={index === content.supportSection.items.length - 1}
              />
            ))}
          </SettingsSection>

          <SettingsSection title={content.securitySection.title}>
            {content.securitySection.items.map((item, index) => (
              <SettingsRow
                key={item.id}
                item={item}
                last={index === content.securitySection.items.length - 1}
              />
            ))}
          </SettingsSection>
        </div>
      </div>
    </div>
  );
}
