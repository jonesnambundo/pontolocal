import { Aside } from "../Aside/index.js";
import { Header } from "../Header/index.js";

type Props = { children: React.ReactNode };

export const Layout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-[#E4EBFF]">
      <Header />
      <Aside />
      <main className="pt-16 md:pt-16 md:pl-20 min-h-screen">
        <div className="md:p-6">{children}</div>
      </main>
    </div>
  );
};
