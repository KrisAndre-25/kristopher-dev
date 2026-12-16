import { AiChat } from "@/components/ui/ai-chat";
import { useUiStrings } from "@/data/ui-strings";
import { useContent } from "@/data/useContent";
import { useLanguage } from "@/hooks/useLanguage";

export function AiChatDemo() {
  const { whatsappUrl } = useContent();
  const { language } = useLanguage();
  return (
    <AiChat
      strings={useUiStrings().aiChat}
      whatsapp={{ href: whatsappUrl, label: language === "en" ? "Message on WhatsApp" : "Escribir por WhatsApp" }}
    />
  );
}
