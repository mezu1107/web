import { Helmet } from "react-helmet-async";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollProgress } from "@/components/ScrollProgress";

interface Props {
  title: string;
  description: string;
  canonical?: string;
  children: React.ReactNode;
}

export const PageLayout = ({ title, description, canonical, children }: Props) => (
  <div className="flex flex-col min-h-screen">
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={`https://www.amenterprises.tech${canonical}`} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </Helmet>
    <ScrollProgress />
    <Header />
    <main className="flex-1">{children}</main>
    <Footer />
    <WhatsAppButton />
  </div>
);
